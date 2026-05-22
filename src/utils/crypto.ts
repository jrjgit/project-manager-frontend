// 使用浏览器原生 Web Crypto API 实现 AES-128-CBC 加密
// 密文格式: base64(iv(16字节) + ciphertext)，与后端 pycryptodome 兼容
const AES_KEY = '7a812f2794bc955eb7b08a3e27dc97ac'

function hexToBytes(hex: string): Uint8Array {
  const bytes = new Uint8Array(hex.length / 2)
  for (let i = 0; i < hex.length; i += 2) {
    bytes[i / 2] = parseInt(hex.substring(i, i + 2), 16)
  }
  return bytes
}

export async function aesEncrypt(plaintext: string): Promise<string> {
  if (!plaintext) return ''
  const keyBytes = hexToBytes(AES_KEY)
  const iv = crypto.getRandomValues(new Uint8Array(16))
  const encoder = new TextEncoder()
  const data = encoder.encode(plaintext)

  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    keyBytes.buffer,
    'AES-CBC',
    false,
    ['encrypt']
  )

  const encrypted = await crypto.subtle.encrypt(
    { name: 'AES-CBC', iv },
    cryptoKey,
    data
  )

  // 拼接 IV + ciphertext
  const combined = new Uint8Array(iv.length + encrypted.byteLength)
  combined.set(iv)
  combined.set(new Uint8Array(encrypted), iv.length)

  // base64 编码
  const binary = String.fromCharCode(...combined)
  return btoa(binary)
}

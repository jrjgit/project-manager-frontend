<template>
  <div class="login-page">
    <div class="login-left">
      <div class="brand">
        <div class="brand-logo">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 2L2 7l10 5 10-5-10-5z"/>
            <path d="M2 17l10 5 10-5"/>
            <path d="M2 12l10 5 10-5"/>
          </svg>
        </div>
        <h1>项目管理系统</h1>
        <p>极简企业项目管理系统</p>
      </div>
      <div class="feature-list">
        <div class="feature-item">
          <div class="feature-icon" style="background: linear-gradient(135deg, #6366f1, #8b5cf6)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          </div>
          <div>
            <div class="feature-title">全流程跟踪</div>
            <div class="feature-desc">从需求到上线，状态变更一目了然</div>
          </div>
        </div>
        <div class="feature-item">
          <div class="feature-icon" style="background: linear-gradient(135deg, #10b981, #34d399)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          </div>
          <div>
            <div class="feature-title">多角色协作</div>
            <div class="feature-desc">产品、开发、测试各司其职高效协同</div>
          </div>
        </div>
        <div class="feature-item">
          <div class="feature-icon" style="background: linear-gradient(135deg, #f59e0b, #fbbf24)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>
          </div>
          <div>
            <div class="feature-title">数据可视化</div>
            <div class="feature-desc">产量看板与员工统计，决策有据可依</div>
          </div>
        </div>
      </div>
    </div>

    <div class="login-right">
      <div class="login-box">
        <h2>欢迎回来</h2>
        <p class="subtitle">登录以继续管理您的项目</p>

        <n-form :model="form" :rules="rules" ref="formRef">
          <n-form-item path="phone" label="手机号">
            <n-input
              v-model:value="form.phone"
              placeholder="请输入手机号"
              size="large"
              :input-props="{ type: 'tel' }"
            />
          </n-form-item>

          <n-form-item path="password" label="密码">
            <n-input
              v-model:value="form.password"
              type="password"
              placeholder="请输入密码"
              size="large"
              show-password-on="mousedown"
              @keyup.enter="handleLogin"
            />
          </n-form-item>

          <n-form-item>
            <n-button
              type="primary"
              size="large"
              style="width: 100%"
              :loading="loading"
              @click="handleLogin"
            >
              登录
            </n-button>
          </n-form-item>

          <div class="register-link">
            还没有账号？<a @click="router.push('/register')">立即注册</a>
          </div>
        </n-form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { userLogin } from '@/api/user'
import { aesEncrypt } from '@/utils/crypto'
import { NForm, NFormItem, NInput, NButton } from 'naive-ui'

const router = useRouter()
const authStore = useAuthStore()
const loading = ref(false)
const formRef = ref<InstanceType<typeof NForm>>()

const form = reactive({
  phone: '',
  password: '',
})

const rules = {
  phone: { required: true, message: '请输入手机号', trigger: 'blur' },
  password: { required: true, message: '请输入密码', trigger: 'blur' },
}

const handleLogin = async () => {
  try {
    await formRef.value?.validate()
  } catch {
    return
  }
  loading.value = true
  try {
    const res = await userLogin({
      phone: await aesEncrypt(form.phone),
      password: await aesEncrypt(form.password),
    })
    authStore.setToken(res.data.data.token)
    ;(window as any).$message?.success('登录成功')
    router.push('/dashboard')
  } catch (e) {
    // handled by interceptor
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-page {
  display: flex;
  min-height: 100vh;
  background: white;
}

.login-left {
  width: 45%;
  background: linear-gradient(160deg, #0f172a 0%, #1e293b 50%, #312e81 100%);
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 60px;
  color: white;
  position: relative;
  overflow: hidden;
}

.login-left::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -50%;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%);
}

.brand {
  position: relative;
  z-index: 1;
  margin-bottom: 60px;
}

.brand-logo {
  width: 56px;
  height: 56px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
  box-shadow: 0 10px 30px rgba(99,102,241,0.3);
}

.brand-logo svg {
  width: 28px;
  height: 28px;
  color: white;
}

.brand h1 {
  font-size: 36px;
  font-weight: 800;
  letter-spacing: -1px;
  margin-bottom: 8px;
}

.brand p {
  font-size: 16px;
  color: rgba(255,255,255,0.55);
}

.feature-list {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 16px;
}

.feature-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  flex-shrink: 0;
}

.feature-icon svg {
  width: 20px;
  height: 20px;
}

.feature-title {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 4px;
}

.feature-desc {
  font-size: 13px;
  color: rgba(255,255,255,0.5);
}

.login-right {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
  background: #f8fafc;
}

.login-box {
  width: 100%;
  max-width: 400px;
  background: white;
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 4px 24px rgba(0,0,0,0.04);
}

.login-box h2 {
  font-size: 26px;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 6px;
}

.subtitle {
  color: #64748b;
  font-size: 14px;
  margin-bottom: 28px;
}

.register-link {
  text-align: center;
  font-size: 14px;
  color: #64748b;
  margin-top: 8px;
}

.register-link a {
  color: #6366f1;
  cursor: pointer;
  font-weight: 500;
}

.register-link a:hover {
  text-decoration: underline;
}
</style>

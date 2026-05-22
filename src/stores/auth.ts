import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('pm_token') || '')
  const isLoggedIn = ref(!!token.value)

  const setToken = (t: string) => {
    token.value = t
    localStorage.setItem('pm_token', t)
    isLoggedIn.value = true
  }

  const logout = () => {
    token.value = ''
    localStorage.removeItem('pm_token')
    isLoggedIn.value = false
  }

  return { token, isLoggedIn, setToken, logout }
})

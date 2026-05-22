import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createDiscreteApi } from 'naive-ui'
import App from './App.vue'
import router from './router'

import './styles/modern.css'

const { message, dialog, notification } = createDiscreteApi(['message', 'dialog', 'notification'])

// 全局挂载，方便在api层使用
;(window as any).$message = message
;(window as any).$dialog = dialog
;(window as any).$notification = notification

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')

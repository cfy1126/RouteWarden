import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

const app = createApp(App)

// 将 addLog 方法挂载到全局属性，供路由守卫使用
app.config.globalProperties.$addLog = null

app.use(router)

// 等待 app 挂载后，从根组件获取 addLog 方法并设置到全局
app.mount('#app')

<template>
  <div id="app">
    <h1>Vue Router 路由守卫演示</h1>
    <nav class="nav">
      <router-link to="/">首页</router-link> |
      <router-link to="/login">登录</router-link> |
      <router-link to="/dashboard">仪表板(需登录)</router-link> |
      <router-link to="/admin">管理员(需权限)</router-link> |
      <router-link to="/user/123">用户详情(动态参数)</router-link> |
      <router-link to="/form">表单页面(组件守卫)</router-link>
    </nav>

    <!-- 显示当前用户状态 -->
    <div class="user-status">
      <span>登录状态: {{ isLoggedIn ? '已登录' : '未登录' }}</span>
      <span v-if="user"> | 用户: {{ user.name }} | 角色: {{ user.role }}</span>
      <button v-if="isLoggedIn" @click="logout">退出登录</button>
    </div>

    <div class="content">
      <router-view />
    </div>

    <!-- 路由守卫日志 -->
    <div class="logs">
      <h3>路由守卫执行日志:</h3>
      <div v-for="(log, index) in logs" :key="index" :class="`log log-${log.type}`">
        {{ log.time }} - [{{ log.type }}] {{ log.message }}
      </div>
    </div>
  </div>
</template>

<script>
import { ref, provide } from 'vue'

export default {
  name: 'App',
  setup() {
    const user = ref(null)
    const logs = ref([])

    // 添加日志的方法
    const addLog = (type, message) => {
      const time = new Date().toLocaleTimeString()
      logs.value.unshift({ type, message, time })
      console.log(`[${type}]`, message)
    }

    // 提供全局状态
    provide('user', user)
    provide('addLog', addLog)

    const isLoggedIn = () => !!user.value

    const logout = () => {
      // 清除 localStorage 中的用户信息
      localStorage.removeItem('user')
      // 清空内存中的用户状态
      user.value = null
      addLog('SYSTEM', '用户退出登录，localStorage 已清空')
    }

    return {
      user,
      logs,
      isLoggedIn,
      logout
    }
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

#app {
  font-family: '微软雅黑', Arial, sans-serif;
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

h1 {
  color: #42b983;
  margin-bottom: 20px;
}

.nav {
  padding: 15px;
  background: #f5f5f5;
  border-radius: 8px;
  margin-bottom: 20px;
}

.nav a {
  color: #2c3e50;
  text-decoration: none;
  margin: 0 10px;
  padding: 5px 10px;
  border-radius: 4px;
  transition: all 0.3s;
}

.nav a:hover,
.nav a.router-link-active {
  background: #42b983;
  color: white;
}

.user-status {
  padding: 10px;
  background: #e8f5e9;
  border-radius: 8px;
  margin-bottom: 20px;
  font-size: 14px;
}

.user-status button {
  margin-left: 10px;
  padding: 5px 15px;
  background: #f44336;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.content {
  padding: 20px;
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  min-height: 200px;
  margin-bottom: 20px;
}

.logs {
  padding: 15px;
  background: #f9f9f9;
  border-radius: 8px;
}

.logs h3 {
  margin-bottom: 10px;
  color: #333;
}

.log {
  padding: 5px 10px;
  margin: 5px 0;
  border-radius: 4px;
  font-size: 13px;
  font-family: monospace;
}

.log-beforeEach { background: #fff3cd; border-left: 4px solid #ffc107; }
.log-afterEach { background: #d1ecf1; border-left: 4px solid #17a2b8; }
.log-beforeEnter { background: #d4edda; border-left: 4px solid #28a745; }
.log-beforeRouteEnter { background: #f8d7da; border-left: 4px solid #dc3545; }
.log-beforeRouteUpdate { background: #e2d9f3; border-left: 4px solid #6f42c1; }
.log-beforeRouteLeave { background: #fce4ec; border-left: 4px solid #e91e63; }
.log-SYSTEM { background: #e0e0e0; border-left: 4px solid #666; }
</style>

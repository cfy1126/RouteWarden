<template>
  <div class="login">
    <h2>登录页面</h2>
    <p class="hint">本页面演示全局前置守卫的登录验证功能</p>

    <div class="login-form">
      <div class="form-group">
        <label>选择用户角色:</label>
        <select v-model="selectedRole">
          <option value="user">普通用户</option>
          <option value="admin">管理员</option>
        </select>
      </div>

      <button @click="handleLogin" class="login-btn">登录</button>

      <div class="accounts-hint">
        <p><strong>测试账号说明:</strong></p>
        <ul>
          <li>普通用户: 可访问仪表板，不能访问管理员页面</li>
          <li>管理员: 可访问仪表板和管理员页面</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script>
import { inject, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'

export default {
  name: 'Login',
  setup() {
    const router = useRouter()
    const route = useRoute()
    const user = inject('user')
    const addLog = inject('addLog')
    const selectedRole = ref('user')

    const handleLogin = () => {
      // 模拟登录
      const mockUser = {
        id: '123',
        name: selectedRole.value === 'admin' ? '管理员' : '普通用户',
        role: selectedRole.value
      }

      // 保存到 localStorage
      localStorage.setItem('user', JSON.stringify(mockUser))
      user.value = mockUser

      addLog('SYSTEM', `用户登录成功: ${mockUser.name}`)

      // 登录后跳转
      const redirect = route.query.redirect || '/'
      router.push(redirect)
    }

    return {
      selectedRole,
      handleLogin
    }
  }
}
</script>

<style scoped>
.login h2 {
  color: #42b983;
  margin-bottom: 10px;
}

.hint {
  color: #666;
  margin-bottom: 20px;
}

.login-form {
  max-width: 400px;
  padding: 30px;
  background: #f9f9f9;
  border-radius: 8px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: bold;
}

.form-group select {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.login-btn {
  width: 100%;
  padding: 12px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.3s;
}

.login-btn:hover {
  background: #33a06f;
}

.accounts-hint {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #ddd;
  font-size: 13px;
  color: #666;
}

.accounts-hint ul {
  margin-left: 20px;
  margin-top: 5px;
}

.accounts-hint li {
  margin: 5px 0;
}
</style>

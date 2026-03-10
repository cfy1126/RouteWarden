<template>
  <div class="admin">
    <h2>管理员页面</h2>
    <p class="info-text">本页面需要管理员权限才能访问</p>

    <div v-if="user" class="admin-panel">
      <div class="header">
        <h3>管理员控制台</h3>
        <span class="badge">ADMIN</span>
      </div>

      <div class="content">
        <p>当前登录管理员: <strong>{{ user.name }}</strong></p>

        <div class="permissions">
          <h4>您的权限:</h4>
          <ul>
            <li>✓ 查看所有用户数据</li>
            <li>✓ 修改系统设置</li>
            <li>✓ 管理用户权限</li>
            <li>✓ 访问管理后台</li>
          </ul>
        </div>
      </div>
    </div>

    <div v-else class="error">
      <p>无法访问: 您没有管理员权限</p>
    </div>
  </div>
</template>

<script>
import { inject, onMounted } from 'vue'

export default {
  name: 'Admin',
  setup() {
    const user = inject('user')
    const addLog = inject('addLog')

    onMounted(() => {
      addLog('SYSTEM', `Admin 页面已加载，用户: ${user.value?.name}`)
    })

    return { user }
  }
}
</script>

<style scoped>
.admin h2 {
  color: #42b983;
  margin-bottom: 10px;
}

.info-text {
  color: #666;
  margin-bottom: 20px;
}

.admin-panel {
  background: #fff;
  border: 2px solid #42b983;
  border-radius: 12px;
  overflow: hidden;
}

.header {
  background: #42b983;
  color: white;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header h3 {
  margin: 0;
}

.badge {
  background: #fff;
  color: #42b983;
  padding: 5px 15px;
  border-radius: 20px;
  font-weight: bold;
  font-size: 14px;
}

.content {
  padding: 30px;
}

.permissions {
  margin-top: 20px;
  padding: 20px;
  background: #f0f9ff;
  border-radius: 8px;
}

.permissions h4 {
  margin-bottom: 15px;
  color: #333;
}

.permissions ul {
  list-style: none;
  padding: 0;
}

.permissions li {
  padding: 8px 0;
  font-size: 16px;
  color: #2c3e50;
}

.error {
  padding: 20px;
  background: #ffebee;
  color: #c62828;
  border-radius: 8px;
  text-align: center;
}
</style>

<template>
  <div class="dashboard">
    <h2>仪表板</h2>
    <p class="info-text">本页面需要登录才能访问 (路由独享守卫 beforeEnter)</p>

    <div v-if="user" class="welcome-card">
      <h3>欢迎, {{ user.name }}!</h3>
      <p>您的角色: <span class="role-badge">{{ user.role }}</span></p>

      <div class="stats">
        <div class="stat-item">
          <span class="stat-label">用户 ID:</span>
          <span class="stat-value">{{ user.id }}</span>
        </div>
      </div>

      <div class="notice">
        <p v-if="user.role !== 'admin'">
          <strong>提示:</strong> 您当前是普通用户，无法访问管理员页面
        </p>
        <p v-else>
          <strong>提示:</strong> 您是管理员，可以访问所有页面
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import { inject, onMounted } from 'vue'

export default {
  name: 'Dashboard',
  setup() {
    const user = inject('user')
    const addLog = inject('addLog')

    onMounted(() => {
      addLog('SYSTEM', `Dashboard 组件已加载，用户: ${user.value?.name}`)
    })

    return { user }
  }
}
</script>

<style scoped>
.dashboard h2 {
  color: #42b983;
  margin-bottom: 10px;
}

.info-text {
  color: #666;
  margin-bottom: 20px;
}

.welcome-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.welcome-card h3 {
  margin-bottom: 15px;
}

.role-badge {
  background: rgba(255, 255, 255, 0.3);
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 14px;
}

.stats {
  margin: 20px 0;
}

.stat-item {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}

.stat-label {
  opacity: 0.9;
}

.stat-value {
  font-weight: bold;
}

.notice {
  margin-top: 20px;
  padding: 15px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 8px;
}
</style>

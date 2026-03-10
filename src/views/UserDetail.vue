<template>
  <div class="user-detail">
    <h2>用户详情页面</h2>
    <p class="info-text">本页面演示组件内守卫 beforeRouteUpdate（动态路由参数变化）</p>

    <div class="user-card">
      <div class="user-info">
        <h3>用户 ID: {{ userId }}</h3>
        <p>用户名: {{ userData.name || '加载中...' }}</p>
        <p>邮箱: {{ userData.email || '加载中...' }}</p>
        <p>角色: {{ userData.role || '加载中...' }}</p>
      </div>

      <div class="nav-buttons">
        <button @click="navigateTo(123)">查看用户 123</button>
        <button @click="navigateTo(456)">查看用户 456</button>
        <button @click="navigateTo(789)">查看用户 789</button>
      </div>
    </div>

    <div class="explanation">
      <h4>beforeRouteUpdate 守卫说明:</h4>
      <p>当在同一个组件内，路由参数发生变化时（如从 /user/123 到 /user/456），</p>
      <p>组件实例会被复用，不会触发 created/mounted 钩子。</p>
      <p>此时需要使用 <code>beforeRouteUpdate</code> 来响应参数变化，重新加载数据。</p>
    </div>
  </div>
</template>

<script>
import { ref, inject, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

export default {
  name: 'UserDetail',

  // ============================================================================
  // 组件内守卫 1: beforeRouteEnter
  // ============================================================================
  // 使用场景: 在组件渲染前获取数据，无法访问组件实例 (this)
  // 注意: 不能访问组件实例，但可以通过 callback 传递数据给组件
  beforeRouteEnter(to, from, next) {
    console.log('[组件内守卫] beforeRouteEnter', { to: to.params.id, from: from.path })

    // 模拟数据加载
    const mockData = {
      123: { name: '张三', email: 'zhangsan@example.com', role: '普通用户' },
      456: { name: '李四', email: 'lisi@example.com', role: '普通用户' },
      789: { name: '王五', email: 'wangwu@example.com', role: 'VIP用户' }
    }

    // 通过 next 的 callback 将数据传递给组件
    next(vm => {
      vm.userData = mockData[to.params.id] || { name: '未知用户', email: '-', role: '-' }
      vm.addLog('beforeRouteEnter', `进入用户详情页: ID=${to.params.id}`)
    })
  },

  // ============================================================================
  // 组件内守卫 2: beforeRouteUpdate
  // ============================================================================
  // 使用场景: 路由参数变化时，在复用的组件内更新数据
  // 执行时机: 当前路由改变，但是组件被复用时调用
  beforeRouteUpdate(to, from, next) {
    console.log('[组件内守卫] beforeRouteUpdate', { to: to.params.id, from: from.params.id })

    const mockData = {
      123: { name: '张三', email: 'zhangsan@example.com', role: '普通用户' },
      456: { name: '李四', email: 'lisi@example.com', role: '普通用户' },
      789: { name: '王五', email: 'wangwu@example.com', role: 'VIP用户' }
    }

    // 可以访问组件实例 this
    this.userData = mockData[to.params.id] || { name: '未知用户', email: '-', role: '-' }
    this.addLog('beforeRouteUpdate', `路由参数更新: ${from.params.id} → ${to.params.id}`)

    next()
  },

  setup() {
    const route = useRoute()
    const router = useRouter()
    const addLog = inject('addLog')

    // 使用 computed 让 userId 自动响应路由参数变化
    const userId = computed(() => route.params.id)
    const userData = ref({})

    const navigateTo = (id) => {
      router.push(`/user/${id}`)
    }

    return {
      userId,
      userData,
      navigateTo,
      addLog
    }
  }
}
</script>

<style scoped>
.user-detail h2 {
  color: #42b983;
  margin-bottom: 10px;
}

.info-text {
  color: #666;
  margin-bottom: 20px;
}

.user-card {
  background: white;
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 30px;
  margin-bottom: 20px;
}

.user-info {
  margin-bottom: 30px;
}

.user-info h3 {
  color: #333;
  margin-bottom: 15px;
}

.user-info p {
  margin: 10px 0;
  font-size: 16px;
  color: #555;
}

.nav-buttons {
  display: flex;
  gap: 10px;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

.nav-buttons button {
  padding: 10px 20px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 14px;
}

.nav-buttons button:hover {
  background: #33a06f;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.explanation {
  background: #fff9e6;
  padding: 20px;
  border-radius: 8px;
  border-left: 4px solid #ffc107;
}

.explanation h4 {
  color: #333;
  margin-bottom: 10px;
}

.explanation p {
  margin: 8px 0;
  line-height: 1.6;
  color: #555;
}

.explanation code {
  background: #f5f5f5;
  padding: 2px 6px;
  border-radius: 3px;
  font-family: 'Courier New', monospace;
  color: #e83e8c;
}
</style>

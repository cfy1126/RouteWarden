import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Login from '../views/Login.vue'
import Dashboard from '../views/Dashboard.vue'
import Admin from '../views/Admin.vue'
import UserDetail from '../views/UserDetail.vue'
import FormPage from '../views/FormPage.vue'

/**
 * ============================================================================
 * Vue Router 路由守卫核心知识点演示
 * ============================================================================
 *
 * 路由守卫主要分为三类：
 * 1. 全局守卫: beforeEach、beforeResolve、afterEach
 * 2. 路由独享守卫: beforeEnter
 * 3. 组件内守卫: beforeRouteEnter、beforeRouteUpdate、beforeRouteLeave
 *
 * 执行顺序: beforeEach → beforeEnter → beforeRouteEnter → beforeResolve → afterEach
 */

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { title: '首页' }
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { title: '登录页', allowAnonymous: true }
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: Dashboard,
    // 路由独享守卫 beforeEnter
    // 使用场景: 特定路由的权限验证、数据预加载
    beforeEnter: (to, from) => {
      console.log('[路由独享守卫] beforeEnter - Dashboard')
      // 检查 localStorage 中的登录状态
      const userStr = localStorage.getItem('user')
      if (!userStr) {
        return {
          path: '/login',
          query: { redirect: to.fullPath }
        }
      }
      return true
    },
    meta: { title: '仪表板', requiresAuth: true }
  },
  {
    path: '/admin',
    name: 'Admin',
    component: Admin,
    // 路由独享守卫 - 验证管理员权限
    beforeEnter: (to, from) => {
      console.log('[路由独享守卫] beforeEnter - Admin')
      const userStr = localStorage.getItem('user')
      if (!userStr) {
        return { path: '/login', query: { redirect: to.fullPath } }
      }

      const user = JSON.parse(userStr)
      if (user.role !== 'admin') {
        return { path: '/dashboard' } // 非管理员跳转到仪表板
      }
      return true
    },
    meta: { title: '管理员页面', requiresAuth: true, requiresAdmin: true }
  },
  {
    path: '/user/:id',
    name: 'UserDetail',
    component: UserDetail,
    meta: { title: '用户详情' }
  },
  {
    path: '/form',
    name: 'FormPage',
    component: FormPage,
    meta: { title: '表单页面' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// ============================================================================
// 1. 全局前置守卫 (beforeEach)
// ============================================================================
// 使用场景: 身份验证、权限控制、页面标题设置、进度条开始
// 执行时机: 导航触发后，在路由被 confirm 前调用
// 参数: to (即将进入的目标路由), from (当前导航正要离开的路由)
// 返回值: false (取消导航) / 返回路由对象 (重定向) / true/undefined (继续导航)
router.beforeEach((to, from) => {
  console.log('[全局前置守卫] beforeEach', { to: to.path, from: from.path })

  // 获取全局注入的 addLog 方法
  const addLog = router.app?.config.globalProperties.$addLog ||
                 (() => {})

  addLog?.('beforeEach', `从 ${from.path} → ${to.path}`)

  // 设置页面标题
  document.title = to.meta.title || 'Vue Router 守卫演示'

  // 进度条开始 (模拟)
  if (window.startProgress) {
    window.startProgress()
  }

  // 权限验证示例
  const userStr = localStorage.getItem('user')

  // 需要登录的页面
  if (to.meta.requiresAuth && !userStr) {
    addLog?.('beforeEach', `未登录，重定向到登录页`)
    return {
      path: '/login',
      query: { redirect: to.fullPath } // 保存目标路径，登录后跳转
    }
  }

  // 已登录用户访问登录页，重定向到首页
  if (to.path === '/login' && userStr) {
    addLog?.('beforeEach', `已登录，重定向到首页`)
    return { path: '/' }
  }

  // 继续导航 (返回 true 或 undefined)
  return true
})

// ============================================================================
// 2. 全局解析守卫 (beforeResolve)
// ============================================================================
// 使用场景: 在所有组件内守卫和异步路由组件被解析之后调用
// 执行时机: 导航确认前的最后一道关卡
router.beforeResolve((to, from) => {
  console.log('[全局解析守卫] beforeResolve', { to: to.path, from: from.path })

  // 这里可以做一些数据预加载完成后的处理
  return true
})

// ============================================================================
// 3. 全局后置钩子 (afterEach)
// ============================================================================
// 使用场景: 页面滚动恢复、进度条结束、分析日志、SEO 更新
// 执行时机: 导航成功完成之后调用
// 注意: 没有 next 函数，因为导航已经完成
router.afterEach((to, from, failure) => {
  console.log('[全局后置钩子] afterEach', { to: to.path, from: from.path, failure })

  const addLog = router.app?.config.globalProperties.$addLog ||
                 (() => {})

  if (failure) {
    addLog?.('afterEach', `导航失败: ${failure.message}`)
    return
  }

  addLog?.('afterEach', `导航完成: ${to.path}`)

  // 进度条结束 (模拟)
  if (window.stopProgress) {
    window.stopProgress()
  }

  // 滚动到页面顶部
  window.scrollTo(0, 0)
})

export default router

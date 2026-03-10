<template>
  <div class="home">
    <h2>首页</h2>
    <p>欢迎来到 Vue Router 路由守卫演示项目！</p>

    <div class="info">
      <h3>本项目演示的核心知识点:</h3>
      <ul>
        <li><strong>全局前置守卫 (beforeEach)</strong>: 身份验证、权限控制、页面标题设置</li>
        <li><strong>全局后置钩子 (afterEach)</strong>: 进度条结束、页面滚动、分析日志</li>
        <li><strong>路由独享守卫 (beforeEnter)</strong>: 特定路由的权限验证</li>
        <li><strong>组件内守卫 (beforeRouteEnter)</strong>: 组件渲染前的数据预加载</li>
        <li><strong>组件内守卫 (beforeRouteUpdate)</strong>: 动态参数变化时的处理</li>
        <li><strong>组件内守卫 (beforeRouteLeave)</strong>: 离开页面前确认未保存的更改</li>
      </ul>
    </div>

    <div class="tip">
      <h4>测试建议:</h4>
      <ol>
        <li>点击"仪表板" - 触发登录验证，会跳转到登录页</li>
        <li>登录后访问"仪表板"和"管理员" - 测试不同角色的权限</li>
        <li>访问"用户详情"并切换不同用户ID - 观察 beforeRouteUpdate</li>
        <li>在"表单页面"输入内容后离开 - 测试 beforeRouteLeave 的确认提示</li>
      </ol>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Home'
}
</script>

<style scoped>
.home h2 {
  color: #42b983;
  margin-bottom: 15px;
}

.info {
  background: #f0f9ff;
  padding: 20px;
  border-radius: 8px;
  margin: 20px 0;
}

.info ul {
  margin-left: 20px;
  margin-top: 10px;
}

.info li {
  margin: 10px 0;
  line-height: 1.6;
}

.tip {
  background: #fff9e6;
  padding: 20px;
  border-radius: 8px;
  margin: 20px 0;
}

.tip ol {
  margin-left: 20px;
  margin-top: 10px;
}

.tip li {
  margin: 8px 0;
  line-height: 1.6;
}
</style>

# Vue Router 路由守卫演示项目

这是一个用于学习和演示 Vue Router 路由守卫核心知识点的项目。

## 项目概述

本项目全面演示了 Vue Router 的所有路由守卫类型，包含实际应用场景和完整的代码示例。适合面试准备和学习参考。

## 核心知识点

### 1. 全局前置守卫 `beforeEach`
- **执行时机**: 导航触发后，在路由被 confirm 前
- **使用场景**:
  - 身份验证（登录拦截）
  - 权限控制
  - 页面标题设置
  - 进度条开始
- **参数**: `to`, `from`, `next`
- **返回值**: `false`(取消) / 路由对象(重定向) / `true`(继续)

### 2. 全局后置钩子 `afterEach`
- **执行时机**: 导航成功完成之后
- **使用场景**:
  - 页面滚动恢复
  - 进度条结束
  - 分析日志
  - SEO 更新
- **参数**: `to`, `from`, `failure`
- **注意**: 没有 `next` 函数

### 3. 路由独享守卫 `beforeEnter`
- **执行时机**: 进入特定路由前
- **使用场景**:
  - 特定路由的权限验证
  - 数据预加载
- **参数**: `to`, `from`, `next`

### 4. 组件内守卫

#### `beforeRouteEnter`
- **执行时机**: 组件渲染前
- **使用场景**: 组件渲染前获取数据
- **注意**: **不能访问组件实例** `this`
- **解决方案**: 通过 `next(vm => {})` 回调访问

#### `beforeRouteUpdate`
- **执行时机**: 路由参数改变，组件复用时
- **使用场景**: 动态路由参数变化时更新数据
- **注意**: **可以访问组件实例** `this`

#### `beforeRouteLeave`
- **执行时机**: 离开当前路由前
- **使用场景**: 离开前确认未保存的更改
- **注意**: **可以访问组件实例** `this`

## 守卫执行顺序

```
beforeEach → beforeEnter → beforeRouteEnter → beforeResolve → afterEach
```

详细说明：
1. **beforeEach**: 全局前置守卫
2. **beforeEnter**: 路由独享守卫
3. **beforeRouteEnter**: 组件内守卫（渲染前）
4. **beforeResolve**: 全局解析守卫
5. **afterEach**: 全局后置钩子

## 安装和运行

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

## 测试建议

1. **测试全局前置守卫（登录验证）**
   - 未登录状态下点击"仪表板"
   - 会自动跳转到登录页
   - 登录后可正常访问

2. **测试路由独享守卫（权限验证）**
   - 普通用户登录后访问"管理员页面"
   - 会被重定向到"仪表板"

3. **测试组件内守卫 `beforeRouteUpdate`**
   - 访问"用户详情"页面
   - 点击不同用户ID按钮
   - 观察组件内数据更新

4. **测试组件内守卫 `beforeRouteLeave`**
   - 在"表单页面"输入内容
   - 尝试跳转到其他页面
   - 会弹出确认提示

## 面试要点

### Q: beforeEach 和 beforeResolve 的区别？
- **beforeEach**: 在导航开始前调用，此时组件可能还未解析
- **beforeResolve**: 在所有组件内守卫和异步路由组件解析完成后调用

### Q: beforeRouteEnter 为什么不能访问 this？
因为守卫执行时组件实例还未创建。可以通过 `next(vm => {})` 回调访问组件实例。

### Q: 如何实现登录拦截？
在 `beforeEach` 中检查 `localStorage` 或 Vuex/Pinia 中的登录状态，未登录则重定向到登录页。

### Q: beforeRouteLeave 的使用场景？
主要用于防止用户在未保存表单的情况下意外离开页面。

## 技术栈

- Vue 3
- Vue Router 4
- Vite

## 项目结构

```
vue-router-guards-demo/
├── src/
│   ├── views/           # 页面组件
│   │   ├── Home.vue           # 首页
│   │   ├── Login.vue          # 登录页
│   │   ├── Dashboard.vue      # 仪表板（需登录）
│   │   ├── Admin.vue          # 管理员页（需权限）
│   │   ├── UserDetail.vue     # 用户详情（演示 beforeRouteUpdate）
│   │   └── FormPage.vue       # 表单页（演示 beforeRouteLeave）
│   ├── router/
│   │   └── index.js      # 路由配置和全局守卫
│   ├── App.vue          # 根组件
│   └── main.js          # 入口文件
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## License

MIT

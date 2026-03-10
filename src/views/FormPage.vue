<template>
  <div class="form-page">
    <h2>表单页面</h2>
    <p class="info-text">本页面演示组件内守卫 beforeRouteLeave（离开页面前的确认提示）</p>

    <div class="form-container">
      <div class="form-group">
        <label for="username">用户名:</label>
        <input
          id="username"
          v-model="formData.username"
          type="text"
          placeholder="请输入用户名"
          @input="hasUnsavedChanges = true"
        >
      </div>

      <div class="form-group">
        <label for="email">邮箱:</label>
        <input
          id="email"
          v-model="formData.email"
          type="email"
          placeholder="请输入邮箱"
          @input="hasUnsavedChanges = true"
        >
      </div>

      <div class="form-group">
        <label for="bio">个人简介:</label>
        <textarea
          id="bio"
          v-model="formData.bio"
          rows="4"
          placeholder="请输入个人简介"
          @input="hasUnsavedChanges = true"
        ></textarea>
      </div>

      <div class="form-actions">
        <button @click="saveForm" class="btn-save">保存</button>
        <button @click="resetForm" class="btn-reset">重置</button>
      </div>

      <div class="status" :class="{ 'has-changes': hasUnsavedChanges }">
        {{ hasUnsavedChanges ? '⚠️ 有未保存的更改' : '✓ 所有更改已保存' }}
      </div>
    </div>

    <div class="explanation">
      <h4>beforeRouteLeave 守卫说明:</h4>
      <p>当用户尝试离开当前页面时，如果有未保存的表单数据，</p>
      <p>系统会弹出确认提示，防止意外丢失数据。</p>
      <p><strong>测试方法:</strong> 在表单中输入内容后，点击导航栏的其他链接。</p>
    </div>

    <div class="test-steps">
      <h4>测试步骤:</h4>
      <ol>
        <li>在上方表单中输入任意内容</li>
        <li>观察状态栏显示"有未保存的更改"</li>
        <li>点击导航栏的其他页面链接（如"首页"）</li>
        <li>会弹出浏览器确认对话框，询问是否离开</li>
        <li>点击"取消"留在当前页，点击"离开"则跳转</li>
        <li>点击"保存"按钮后，再次导航将不再提示</li>
      </ol>
    </div>
  </div>
</template>

<script>
import { ref, reactive, inject } from 'vue'
import { useRouter } from 'vue-router'

export default {
  name: 'FormPage',

  // ============================================================================
  // 组件内守卫 3: beforeRouteLeave
  // ============================================================================
  // 使用场景: 离开页面前确认未保存的更改、防止误操作
  // 执行时机: 导航即将离开该组件的路由时调用
  // 注意: 可以访问组件实例 this
  beforeRouteLeave(to, from, next) {
    console.log('[组件内守卫] beforeRouteLeave', { to: to.path, hasChanges: this.hasUnsavedChanges })

    this.addLog('beforeRouteLeave', `准备离开: ${from.path} → ${to.path}`)

    // 如果有未保存的更改，弹出确认提示
    if (this.hasUnsavedChanges) {
      const answer = window.confirm(
        '您有未保存的更改，确定要离开吗？\n\n点击"确定"将丢失所有未保存的内容。'
      )

      if (answer) {
        this.addLog('beforeRouteLeave', '用户确认离开，放弃未保存的更改')
        next() // 确认离开
      } else {
        this.addLog('beforeRouteLeave', '用户取消离开，留在当前页')
        next(false) // 取消离开
      }
    } else {
      next() // 没有未保存的更改，直接离开
    }
  },

  setup() {
    const router = useRouter()
    const addLog = inject('addLog')

    const formData = reactive({
      username: '',
      email: '',
      bio: ''
    })

    const hasUnsavedChanges = ref(false)
    const originalData = reactive({ ...formData })

    const saveForm = () => {
      // 模拟保存操作
      Object.assign(originalData, formData)
      hasUnsavedChanges.value = false
      addLog('SYSTEM', '表单已保存')
      alert('保存成功！')
    }

    const resetForm = () => {
      formData.username = ''
      formData.email = ''
      formData.bio = ''
      hasUnsavedChanges.value = false
      addLog('SYSTEM', '表单已重置')
    }

    return {
      formData,
      hasUnsavedChanges,
      saveForm,
      resetForm,
      addLog
    }
  }
}
</script>

<style scoped>
.form-page h2 {
  color: #42b983;
  margin-bottom: 10px;
}

.info-text {
  color: #666;
  margin-bottom: 20px;
}

.form-container {
  background: white;
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 30px;
  margin-bottom: 20px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: #333;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  transition: border-color 0.3s;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #42b983;
  box-shadow: 0 0 0 3px rgba(66, 185, 131, 0.1);
}

.form-actions {
  display: flex;
  gap: 10px;
  margin-top: 25px;
}

.btn-save,
.btn-reset {
  padding: 12px 24px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-save {
  background: #42b983;
  color: white;
}

.btn-save:hover {
  background: #33a06f;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(66, 185, 131, 0.3);
}

.btn-reset {
  background: #f5f5f5;
  color: #666;
}

.btn-reset:hover {
  background: #e0e0e0;
}

.status {
  margin-top: 20px;
  padding: 10px 15px;
  border-radius: 6px;
  font-size: 14px;
  text-align: center;
  background: #d4edda;
  color: #155724;
  transition: all 0.3s;
}

.status.has-changes {
  background: #fff3cd;
  color: #856404;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.explanation {
  background: #e8f5e9;
  padding: 20px;
  border-radius: 8px;
  border-left: 4px solid #42b983;
  margin-bottom: 20px;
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

.test-steps {
  background: #f0f9ff;
  padding: 20px;
  border-radius: 8px;
  border-left: 4px solid #2196f3;
}

.test-steps h4 {
  color: #333;
  margin-bottom: 10px;
}

.test-steps ol {
  margin-left: 20px;
}

.test-steps li {
  margin: 8px 0;
  line-height: 1.6;
  color: #555;
}
</style>

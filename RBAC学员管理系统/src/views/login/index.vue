<template>
  <div class="login-container">
    <div class="header">
      <a href="#">
        <img class="logo" src="@/assets/vue.svg" />
        <span class="text">RBAC学员管理系统</span>
      </a>
      <span class="date">{{ currentTime }}</span>
    </div>
    <el-form
      ref="ruleFormRef"
      style="max-width: 600px"
      :model="form"
      :rules="rules"
      status-icon
      label-width="auto"
      class="login-form"
    >
      <div class="login-name">
        <img src="@/assets/vue.svg" />
        <span class="title-text">RBAC</span>
      </div>
      <h3 class="login-title">账号密码登录</h3>
      <el-form-item label="账号" prop="username">
        <el-input v-model="form.username" placeholder="请输入账号" />
      </el-form-item>
      <el-form-item label="密码" prop="password">
        <el-input
          v-model="form.password"
          type="password"
          placeholder="请输入密码"
        />
      </el-form-item>
      <el-form-item>
        <el-button
          type="primary"
          @click="submitForm(ruleFormRef)"
          class="login-button"
        >
          登录
        </el-button>
      </el-form-item>
      <div class="login-end">登录即代表您同意《用户协议》和《隐私协议》</div>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, reactive, ref } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import { useRouter } from 'vue-router'
import useUserStore from '@/store/modules/user'
import { ElMessage } from 'element-plus'
import { formateTime } from '@/utils/dateUtils'

let router = useRouter()
let useStore = useUserStore()

// 表单元素对象 , 和 ref 值对应
const ruleFormRef = ref<FormInstance>()

// 收集表单数据对象
const form = reactive({
  username: '',
  password: '',
})

const validateUserName = (_rule: any, value: any, callback: any) => {
  value = value.trim()
  const length = value && value.length
  const pwdReg = /^[a-zA-Z0-9_]+$/
  if (value === '') {
    callback(new Error('请输入用户名'))
  } else if (length < 4 || length > 12) {
    callback(new Error('长度在 4 到 12 个字符'))
  } else if (!pwdReg.test(value)) {
    callback(new Error('账号必须由英文、字母和下划线组成'))
  } else {
    callback()
  }
}

// 校验规则
const rules = reactive<FormRules>({
  username: [
    {
      required: true,
      validator: validateUserName,
      trigger: ['blur', 'change'],
    },
  ],
  password: [
    { required: true, message: '请输入密码', trigger: ['blur', 'change'] },
    {
      min: 3,
      max: 5,
      message: '长度在 3 到 5 之间',
      trigger: ['blur', 'change'],
    },
  ],
})

// 提交按钮
const submitForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.validate(async (valid) => {
    if (valid) {
      try {
        await useStore.userLogin(form)
        router.replace('/')
        ElMessage({
          message: '登录成功',
          type: 'success',
        })
      } catch (error) {
        ElMessage({
          message: '登录失败',
          type: 'error',
        })
      }
    } else {
      ElMessage({
        type: 'error',
        message: '验证失败',
      })
    }
  })
}

let currentTime = ref<string>('')

let timer: ReturnType<typeof setInterval>

const getTime = () => {
  timer = setInterval(() => {
    currentTime.value = formateTime(Date.now())
  }, 1000)
}

onMounted(() => {
  getTime()
})

// 清除定时器，避免内存泄漏
onUnmounted(() => {
  clearInterval(timer)
})
</script>

<style scoped>
.login-container {
  position: absolute;
  top: 0;
  left: 0;
  background: url('@/assets/image.png');
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.login-form {
  width: 350px;
  margin: 180px auto;
  background-color: rgb(245, 248, 250);
  border-radius: 20px;
  padding: 30px;
}

.login-name {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-bottom: 20px;
}

.login-name img {
  height: 30px;
}

.title-text {
  font-size: 20px;
  font-weight: bold;
}

.login-button {
  width: 100%;
}

.login-end {
  text-align: center;
  font-size: 12px;
}

.header {
  background-color: #2a3c4d;
  position: absolute;
  left: 0;
  top: 0;
  right: 0;
  height: 50px;
  line-height: 50px;
}

.logo {
  vertical-align: middle;
  padding: 0 10px 0 20px;
  width: 25px;
  height: 25px;
}

.text {
  color: white;
}

a {
  text-decoration: none;
}

.date {
  float: right;
  margin-right: 70px;
  color: white;
}
</style>

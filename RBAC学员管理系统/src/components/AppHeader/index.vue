<template>
  <div class="header">
    <a href="#">
      <img class="logo" src="@/assets/vue.svg" />
      <span class="text">RBAC学员管理系统</span>
    </a>

    <el-dropdown trigger="click" @command="handleCommand">
      <span class="el-dropdown-link">
        {{ useStore.user?.username }}
        <el-icon class="el-icon--right"><arrow-down /></el-icon>
      </span>
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item command="a">修改密码</el-dropdown-item>
          <el-dropdown-item command="b">退出登录</el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </el-dropdown>

    <span class="date">{{ currentTime }}</span>

    <!-- 修改密码对话框 -->
    <el-dialog v-model="dialogFormVisible" title="修改密码" width="500px">
      <el-form
        :model="userForm"
        ref="userFormRef"
        label-position="right"
        label-width="80px"
        :rules="rules"
      >
        <el-form-item label="旧密码" prop="oldPass">
          <el-input v-model="userForm.oldPass" type="password" />
        </el-form-item>
        <el-form-item label="新密码" prop="newPass">
          <el-input v-model="userForm.newPass" type="password" />
        </el-form-item>
        <el-form-item label="确认密码" prop="checkPass">
          <el-input v-model="userForm.checkPass" type="password" />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogFormVisible = false">取消</el-button>
          <el-button type="primary" @click="updatePwd(userFormRef)">
            确认
          </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ArrowDown } from '@element-plus/icons-vue'
import { nextTick, onMounted, onUnmounted, reactive, ref } from 'vue'
import { formateTime } from '@/utils/dateUtils'
import useUserStore from '@/store/modules/user'
import { useRouter } from 'vue-router'
import type { FormInstance, FormRules } from 'element-plus'
import { reqCheckPwd, reqUpdatePwd } from '@/api/user/index'

let useStore = useUserStore()

let router = useRouter()

// 弹窗是否显示
const dialogFormVisible = ref(false)

// 表单元素对象
const userFormRef = ref<FormInstance>()

// 收集表单内容
const userForm = reactive({
  oldPass: '',
  newPass: '',
  checkPass: '',
})

const validateOldPass = (_rule: any, value: any, callback: any) => {
  reqCheckPwd({ userId: useStore.user?._id as string, password: value }).then(
    (response) => {
      if (response.status == 0) {
        callback()
      } else {
        callback(new Error(response.msg))
      }
    },
  )
}

const validateNewPass = (_rule: any, value: any, callback: any) => {
  if (value !== userForm.newPass) {
    callback(new Error('两次输入密码不一致'))
  } else {
    callback()
  }
}

// 校验规则
const rules = reactive<FormRules>({
  oldPass: [{ required: true, validator: validateOldPass, trigger: 'blur' }],
  newPass: [{ required: true, message: '请输入新密码', trigger: 'blur' }],
  checkPass: [
    {
      required: true,
      validator: validateNewPass,
      trigger: 'change',
    },
  ],
})

// 修改密码
const updatePwd = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.validate(async (valid) => {
    if (valid) {
      reqUpdatePwd({
        userId: useStore.user?._id as string,
        password: userForm.newPass,
      }).then((response) => {
        if (response.status == 0) {
          handleLogout()
          dialogFormVisible.value = false
        }
      })
    } else {
    }
  })
}

// 打开弹窗
const handlePwd = () => {
  dialogFormVisible.value = true
  nextTick(() => {
    userFormRef.value?.resetFields()
  })
}

// 退出登录
const handleLogout = () => {
  useStore.userLogout()
  if (!useStore.user) {
    router.replace('/login')
  }
}

const handleCommand = (command: string) => {
  switch (command) {
    case 'a':
      // 修改密码
      handlePwd()
      break
    case 'b':
      // 退出登录
      handleLogout()
      break
    default:
      break
  }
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

.el-dropdown-link {
  cursor: pointer;
  color: white;
  display: flex;
  align-items: center;
}

.el-dropdown {
  float: right;
  height: 50px;
  margin-right: 40px;
  line-height: 50px;
}

.date {
  float: right;
  margin-right: 70px;
  color: white;
}
</style>

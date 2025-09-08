<template>
  <div class="user">
    <div class="user_button">
      <el-button color="#626aef" type="primary" @click="handleAdd()">
        添加用户
      </el-button>
    </div>

    <!-- 用户表格 -->
    <el-table class="user_table" :data="userList" border style="width: 90%" height="460px">
      <el-table-column prop="username" label="用户名" />
      <el-table-column prop="name" label="姓名" />
      <el-table-column prop="phone" label="电话" />
      <el-table-column prop="create_time" :formatter="resetDate" label="创建时间" />
      <el-table-column prop="role_id" :formatter="formateRole" label="所属角色" />
      <el-table-column label="操作">
        <!-- #default="scope"：scope 是作用域插槽传递的参数，它包含了当前行的相关数据（如 scope.row 表示当前行数据）。 -->
        <template #default="scope">
          <el-button size="small" @click="handleEdit(scope.row._id)">
            编辑
          </el-button>
          <el-button size="small" type="danger" @click="handleDelete(scope.row._id)">
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页控件 -->
    <el-pagination v-model:current-page="currentPage" v-model:page-size="pageSize" :page-sizes="[5, 10, 15, 20]"
      layout="total, sizes, prev, pager, next, jumper" :total="total" @size-change="handleSizeChange"
      @current-change="handleCurrentChange" />

    <!-- 添加用户弹窗 -->
    <el-dialog v-model="userFormVisible" title="添加用户" width="500px" style="height: 410px" :close-on-click-modal="false"
      close-on-press-escape="true">
      <el-form :model="userForm" ref="userFormRef" label-position="right" label-width="80px" :rules="rules"
        style="width: 410px">
        <el-form-item label="用户名" prop="username" style="margin: 20px">
          <el-input v-model="userForm.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="密码" prop="password" style="margin: 20px">
          <el-input v-model="userForm.password" placeholder="请输入密码" type="password" />
        </el-form-item>
        <el-form-item label="姓名" prop="name" style="margin: 20px">
          <el-input v-model="userForm.name" placeholder="请输入姓名" />
        </el-form-item>
        <el-form-item label="所属角色" prop="role_id" style="margin: 20px">
          <el-select v-model="userForm.role_id" placeholder="请选择角色" style="width: 300px">
            <el-option v-for="item in options" :key="item._id" :label="item.name" :value="item._id" />
          </el-select>
        </el-form-item>
        <el-form-item label="电话号码" prop="phone" style="margin: 20px">
          <el-input v-model="userForm.phone" placeholder="请输入电话号码" />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="userFormVisible = false">取消</el-button>
          <el-button type="primary" @click="
            userForm._id == null
              ? addUser(userFormRef)
              : updateUser(userFormRef)
            ">
            确认
          </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { nextTick, onMounted, reactive, ref } from 'vue'
import {
  ElMessage,
  ElMessageBox,
  type FormInstance,
  type FormRules,
} from 'element-plus'
import useUserStore from '@/store/modules/user'
import { formateDate } from '@/utils/dateUtils'
import type { userInfoData } from '@/api/user/type'
import type { roleInfoData } from '@/api/role/type'
import useRoleStore from '@/store/modules/role'

const userStore = useUserStore()
const roleStore = useRoleStore()

// 时间格式化
const resetDate = (
  _row: any,
  _column: any,
  cellValue: number,
  _index: number,
) => {
  // console.log(cellValue);
  return formateDate(cellValue)
}

// 角色格式化
const formateRole = (
  _row: any,
  _column: any,
  cellValue: string,
  _index: number,
) => {
  // 双等号
  let role = options.value?.find((item) => item._id == cellValue)
  return role?.name
}

// 当前页面
const currentPage = ref(1)
// 每页显示多少条数据
const pageSize = ref(10)
// 数据总条数
const total = ref(0)

// 数据列表
let userList = ref<userInfoData[] | undefined>([])

// 角色选择器列表
let options = ref<roleInfoData[] | undefined>([])

// 弹窗是否显示
const userFormVisible = ref(false)

// 表单元素对象
const userFormRef = ref<FormInstance>()

// 收集表单内容
const userForm = reactive({
  _id: null,
  username: '',
  password: '',
  name: '',
  phone: '',
  role_id: '',
})

// page-size 改变时触发
const handleSizeChange = (val: number) => {
  pageSize.value = val
  // 因为调用需要传参所以再调用
  getUserList()
}

// current-page 改变时触发
const handleCurrentChange = (val: number) => {
  currentPage.value = val
  getUserList()
}

const validateUsername = (_rule: any, value: any, callback: any) => {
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

const validatePhone = (_rule: any, value: any, callback: any) => {
  value = value.trim()
  const phoneReg =
    /^(13[0-9]|14[01456879]|15[0-35-9]|16[2567]|17[0-8]|18[0-9]|19[0-35-9])\d{8}$/
  if (value == '') {
    callback(new Error('请输入手机号码'))
  } else if (!phoneReg.test(value)) {
    callback(new Error('请输入正确的手机号码'))
  } else {
    callback()
  }
}

// 校验规则
const rules = reactive<FormRules>({
  username: [
    {
      required: true,
      validator: validateUsername,
      trigger: ['change', 'blur'],
    },
  ],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  role_id: [{ required: true, message: '请选择所属角色', trigger: 'blur' }],
  phone: [
    { required: true, validator: validatePhone, trigger: ['change', 'blur'] },
  ],
})

// 打开添加用户弹窗
const handleAdd = () => {
  userFormVisible.value = true
  nextTick(() => {
    userFormRef.value?.resetFields()
  })
  // 每次弹窗显示之前先初始化一下user对象，防止编辑过后user对象内一直存储信息，_id不再为null，无法进行添加操作
  // @ts-ignore
  userForm = reactive({
    _id: null,
    username: '',
    password: '',
    name: '',
    phone: '',
    role_id: '',
  })
}

// 添加用户按钮提交
const addUser = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.validate(async (valid) => {
    if (valid) {
      userStore.addUser(userForm as unknown as userInfoData).then(() => {
        userFormVisible.value = false
        getUserList()
      })
    } else {
    }
  })
}

// 编辑按钮回调
const handleEdit = (_id: string) => {
  userFormVisible.value = true
  userStore.findUser(_id).then((response) => {
    Object.assign(userForm, response)
  })
}

// 编辑用户
const updateUser = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.validate((valid) => {
    if (valid) {
      userStore.updateUser(userForm as unknown as userInfoData).then(() => {
        userFormVisible.value = false
        getUserList()
      })
    } else {
    }
  })
}

// 删除按钮回调
const handleDelete = (_id: string) => {
  ElMessageBox.confirm('确认要删除此条数据吗?', 'Warning', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(() => {
    userStore.deleteUser(_id).then(() => {
      getUserList()
      ElMessage({
        type: 'success',
        message: '删除成功',
      })
    })
  })
}

// 获取用户列表
const getUserList = () => {
  userStore
    .getUserList({ page: currentPage.value, size: pageSize.value })
    .then((response) => {
      userList.value = userStore.users
      total.value = response?.total as number
    })
}

const getRoleList = () => {
  // roles里有直接赋值，没有就调用方法
  if (roleStore.role?.length) {
    options.value = roleStore.role
  } else {
    roleStore.getRoleList().then(() => {
      options.value = roleStore.role
    })
  }
}

onMounted(() => {
  getUserList()
  getRoleList()
})
</script>

<style scoped>
.user_button {
  margin: 40px;
}

.user_table {
  margin-left: 40px;
}

.el-pagination {
  margin: 40px;
}
</style>

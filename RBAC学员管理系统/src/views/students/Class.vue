<template>
  <div class="class">
    <div class="class_button">
      <el-form ref="searchFormRef" :inline="true">
        <el-form-item>
          <el-button color="#626aef" type="primary" @click="handleAdd()">
            添加班级
          </el-button>
        </el-form-item>
        <el-form-item>
          <el-select v-model="classSelectForm.teacher_id" placeholder="根据授课教师查询"
            style="width: 160px; margin-left: 160px">
            <el-option v-for="item in Toptions" :key="item._id" :label="item.name" :value="item._id" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-select v-model="classSelectForm.manager_id" placeholder="根据学管查询" style="width: 160px; margin-left: 10px">
            <el-option v-for="item in Moptions" :key="item._id" :label="item.name" :value="item._id" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button color="#626aef" type="primary" :icon="Search" style="margin-left: 10px" @click="handleSearch()">
            查询
          </el-button>
          <el-button color="#626aef" style="margin-left: 20px" @click="handleReset()">
            重置
          </el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 班级表格 -->
    <el-table class="class_table" :data="classList" border style="width: 90%" height="460px">
      <el-table-column type="index" :index="indexMethod" label="序号" width="60px" />
      <el-table-column prop="classname" label="班级名称" />
      <el-table-column prop="teacher_id" :formatter="formateTeacher" label="授课教师" />
      <el-table-column prop="manager_id" :formatter="formateManager" label="学管" />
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

    <!-- 添加班级弹窗 -->
    <el-dialog v-model="classFormVisible" title="添加班级" width="500px" style="height: 310px" :close-on-click-modal="false"
      close-on-press-escape="true">
      <el-form :model="classForm" ref="classFormRef" label-position="right" label-width="80px" :rules="rules"
        style="width: 410px">
        <el-form-item label="班级名称" prop="classname" style="margin: 20px">
          <el-input v-model="classForm.classname" placeholder="请输入班级名称" />
        </el-form-item>
        <el-form-item label="授课教师" prop="teacher_id" style="margin: 20px">
          <el-select v-model="classForm.teacher_id" placeholder="请选择授课教师" style="width: 300px">
            <el-option v-for="item in Toptions" :key="item._id" :label="item.name" :value="item._id" />
          </el-select>
        </el-form-item>
        <el-form-item label="学管" prop="manager_id" style="margin: 20px">
          <el-select v-model="classForm.manager_id" placeholder="请选择学管" style="width: 300px">
            <el-option v-for="item in Moptions" :key="item._id" :label="item.name" :value="item._id" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="classFormVisible = false">取消</el-button>
          <el-button type="primary" @click="
            classForm._id == null
              ? addClass(classFormRef)
              : updateClass(classFormRef)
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
import type { userInfoData } from '@/api/user/type'
import type { roleInfoData } from '@/api/role/type'
import useRoleStore from '@/store/modules/role'
import type { classInfoData, searchMapData } from '@/api/class/type'
import useClassStore from '@/store/modules/class'
import { Search } from '@element-plus/icons-vue'

const userStore = useUserStore()
const roleStore = useRoleStore()
const classStore = useClassStore()

// 校正序号
const indexMethod = (index: number) => {
  return (currentPage.value - 1) * pageSize.value + index + 1
}

// 授课教师格式化
const formateTeacher = (
  _row: any,
  _column: any,
  cellValue: string,
  _index: number,
) => {
  let teacher = Toptions.value?.find((item) => item._id == cellValue)
  return teacher?.name
}

// 学管格式化
const formateManager = (
  _row: any,
  _column: any,
  cellValue: string,
  _index: number,
) => {
  let manager = Moptions.value?.find((item) => item._id == cellValue)
  return manager?.name
}

// 当前页面
const currentPage = ref(1)
// 每页显示多少条数据
const pageSize = ref(10)
// 数据总条数
const total = ref(0)

// 数据列表
let classList = ref<classInfoData[] | undefined>([])

// 用户列表
let userList = ref<userInfoData[] | undefined>([])

// 角色列表
let roleList = ref<roleInfoData[] | undefined>([])

// 角色为教师的id
let teacher_role_id = ref<string | undefined>('')

// 角色为学管的id
let manager_role_id = ref<string | undefined>('')

// 授课教师选择器列表
let Toptions = ref<userInfoData[] | undefined>([])

// 学管选择器列表
let Moptions = ref<userInfoData[] | undefined>([])

// 弹窗是否显示
const classFormVisible = ref(false)

// 表单元素对象
const classFormRef = ref<FormInstance>()

// 搜索表单元素对象
const searchFormRef = ref<FormInstance>()

// 收集表单内容
// @ts-ignore
const classForm = reactive<classInfoData | undefined>({
  _id: null,
  classname: '',
  teacher_id: '',
  manager_id: '',
})

// 搜索部分元素
// @ts-ignore
let classSelectForm = reactive<searchMapData | undefined>({
  teacher_id: '',
  manager_id: '',
})

// page-size 改变时触发
const handleSizeChange = (val: number) => {
  pageSize.value = val
  // 因为调用需要传参所以再调用
  getClassList()
}

// current-page 改变时触发
const handleCurrentChange = (val: number) => {
  currentPage.value = val
  getClassList()
}

// 校验规则
const rules = reactive<FormRules>({
  classname: [{ required: true, message: '请输入班级名称', trigger: 'blur' }],
  teacher_id: [{ required: true, message: '请选择授课教师', trigger: 'blur' }],
  manager_id: [{ required: true, message: '请选择学管', trigger: 'blur' }],
})

// 打开添加班级弹窗
const handleAdd = () => {
  classFormVisible.value = true
  nextTick(() => {
    classFormRef.value?.resetFields()
  })
  // 每次弹窗显示之前先初始化一下user对象，防止编辑过后user对象内一直存储信息，_id不再为null，无法进行添加操作
  // @ts-ignore
  classForm._id = null
  classForm.classname = ''
  classForm.teacher_id = ''
  classForm.manager_id = ''
}

// 添加班级按钮提交
const addClass = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.validate(async (valid) => {
    if (valid) {
      classStore.addClass(classForm).then(() => {
        classFormVisible.value = false
        getClassList()
      })
    } else {
    }
  })
}

// 编辑按钮显示弹窗
const handleEdit = (_id: string) => {
  classFormVisible.value = true
  classStore.findClass(_id).then((response) => {
    Object.assign(classForm, response)
  })
}

// 编辑班级
const updateClass = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.validate((valid) => {
    if (valid) {
      classStore.updateClass(classForm).then(() => {
        classFormVisible.value = false
        getClassList()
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
    classStore.deleteClass(_id).then(() => {
      getClassList()
      ElMessage({
        type: 'success',
        message: '删除成功',
      })
    })
  })
}

// 查询回调
const handleSearch = () => {
  getClassList()
}

// 重置回调
const handleReset = () => {
  classSelectForm.manager_id = ''
  classSelectForm.teacher_id = ''
}

// 获取班级列表
const getClassList = () => {
  classStore
    .getClassList({
      page: currentPage.value,
      size: pageSize.value,
      searchMap: classSelectForm,
    })
    .then((response) => {
      classList.value = classStore.classes
      total.value = response?.total as number
    })
}

// 获取角色列表
const getRoleList = async () => {
  if (!roleStore.role?.length) {
    await roleStore.getRoleList()
  }
  roleList.value = roleStore.role
  let teacher = roleList.value?.find((item) => item.name === '教师')
  teacher_role_id.value = teacher?._id
  let manager = roleList.value?.find((item) => item.name === '学管')
  manager_role_id.value = manager?._id
}

// 获取用户列表
const getUserList = async () => {
  await getRoleList()
  if (!userStore.users?.length) {
    await userStore.getUserAll()
  }
  userList.value = userStore.users
  Toptions.value = userList.value.filter(
    (item) => item.role_id == teacher_role_id.value,
  )
  Moptions.value = userList.value.filter(
    (item) => item.role_id == manager_role_id.value,
  )
}

onMounted(async () => {
  getClassList()
  await getUserList()
})
</script>

<style scoped>
.class_button {
  margin: 40px;
}

.class_table {
  margin-left: 40px;
}

.el-pagination {
  margin: 40px;
}
</style>

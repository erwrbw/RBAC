<template>
  <div class="role">
    <div class="role_button">
      <el-button color="#626aef" type="primary" @click="handleAdd()">
        添加角色
      </el-button>
      <el-button
        color="#626aef"
        type="primary"
        :disabled="currentRow == null ? true : false"
        @click="handleUpdate()"
      >
        设置角色权限
      </el-button>
    </div>

    <!-- 角色表格 -->
    <el-table
      class="role_button"
      :data="roleList"
      border
      style="width: 90%"
      :highlight-current-row="currentRow == null ? false : true"
      height="380px"
      @current-change="handleCurrentChange"
      @click="handleTableClick"
    >
      <el-table-column type="index" label="序号" width="60" />
      <el-table-column prop="name" label="角色名称" />
      <el-table-column
        prop="create_time"
        :formatter="resetDate"
        label="创建时间"
      />
      <el-table-column
        prop="auth_time"
        :formatter="resetDate"
        label="授权时间"
      />
      <el-table-column prop="auth_name" label="授权人" />
    </el-table>

    <!-- 添加角色弹窗 -->
    <el-dialog
      v-model="roleFormVisible"
      title="添加角色"
      width="500px"
      style="height: 200px"
      :close-on-click-modal="false"
      close-on-press-escape="true"
    >
      <el-form
        :model="roleForm"
        ref="roleFormRef"
        label-position="right"
        label-width="80px"
        :rules="rules"
      >
        <el-form-item label="角色名称" prop="name" style="margin: 20px">
          <el-input v-model="roleForm.name" placeholder="请输入角色名称" />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="roleFormVisible = false">取消</el-button>
          <el-button type="primary" @click="addRole(roleFormRef)">
            确认
          </el-button>
        </div>
      </template>
    </el-dialog>

    <!-- 设置角色权限弹窗 -->
    <el-dialog
      v-model="roleAuthVisible"
      title="设置角色权限"
      width="500px"
      style="height: 400px"
      :close-on-click-modal="false"
      close-on-press-escape="true"
    >
      <Auth :role="currentRow" v-if="roleAuthVisible" ref="authRef"></Auth>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="roleAuthVisible = false">取消</el-button>
          <el-button type="primary" @click="upadteRole()">确认</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { nextTick, onMounted, reactive, ref } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import type { roleInfoData } from '@/api/role/type'
import useRoleStore from '@/store/modules/role'
import useUserStore from '@/store/modules/user'
import Auth from './component/Auth.vue'
import { formateDate } from '@/utils/dateUtils'

const roleStore = useRoleStore()
const userStore = useUserStore()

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

// 数据列表
let roleList = ref<roleInfoData[] | undefined>([])

// 选中当前行(当前行数据，可以传递)
let currentRow = ref()

// 弹窗是否显示
const roleFormVisible = ref(false)
const roleAuthVisible = ref(false)

// 表单元素对象
const roleFormRef = ref<FormInstance>()

// 收集表单内容
const roleForm = reactive({
  name: '',
})

// Auth中ref对象，可以获取其数据方法
const authRef = ref()

// 校验规则
const rules = reactive<FormRules>({
  name: [{ required: true, message: '请输入角色名称', trigger: 'blur' }],
})

// 打开添加角色弹窗
const handleAdd = () => {
  roleFormVisible.value = true
  nextTick(() => {
    roleFormRef.value?.resetFields()
  })
}

// 打开设置角色权限弹窗
const handleUpdate = () => {
  roleAuthVisible.value = true
  nextTick(() => {
    roleFormRef.value?.resetFields()
  })
}

// 添加角色按钮提交
const addRole = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.validate(async (valid) => {
    if (valid) {
      roleStore.addRole(roleForm).then(() => {
        roleFormVisible.value = false
        // 刷新数据列表
        getRoleList()
      })
    } else {
    }
  })
}

// 设置角色权限按钮提交
const upadteRole = () => {
  const newCheckedKeys = authRef.value.getMenus()
  console.log(newCheckedKeys)
  currentRow.value.name = newCheckedKeys.name
  currentRow.value.auth_name = userStore.user?.username
  currentRow.value.menus = newCheckedKeys.menus
  roleStore.updateRole(currentRow.value).then(() => {
    roleAuthVisible.value = false
    getRoleList()
  })
}

// 新增：点击表格空白处取消高亮
const handleTableClick = (event: MouseEvent) => {
  const target = event.target as HTMLElement
  // 如果点击的不是 tr（行元素），则取消高亮
  if (!target.closest('tr')) {
    currentRow.value = null
  }
}

// 表格高亮解锁按钮
const handleCurrentChange = (val: any) => {
  console.log(val)
  currentRow.value = val
}

// 获取角色列表
const getRoleList = () => {
  roleStore.getRoleList().then(() => {
    roleList.value = roleStore.role
  })
}

onMounted(() => {
  getRoleList()
})
</script>

<style scoped>
.role_button {
  margin: 40px;
}

.role_table {
  margin-left: 40px;
}
</style>

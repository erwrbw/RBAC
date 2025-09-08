<template>
  <div>
    <el-form
      :model="authForm"
      ref="authFormRef"
      label-position="right"
      label-width="80px"
      :rules="rules"
    >
      <el-form-item label="角色名称" prop="name" style="margin: 20px">
        <el-input v-model="authForm.name" placeholder="请输入角色名称" />
      </el-form-item>
    </el-form>
    <el-tree
      style="max-width: 600px"
      :data="authList"
      show-checkbox
      node-key="index"
      default-expand-all="true"
      :default-checked-keys="checkedKeys"
      @check-change="handleCheckChange"
    />
  </div>
</template>

<script lang="ts" setup>
import type { FormInstance, FormRules } from 'element-plus'
import { reactive, ref, onMounted } from 'vue'
import menuList from '@/config/menuConfig'
import type { roleInfoData } from '@/api/role/type'

// 接收父组件传递的值
const props = defineProps(['role'])

// 表单元素对象
const authFormRef = ref<FormInstance>()

// 收集表单内容
let authForm = reactive<roleInfoData>({
  name: '',
})

// 校验规则
const rules = reactive<FormRules>({
  name: [{ required: true, message: '请输入角色名称', trigger: 'blur' }],
})

interface Tree {
  index: string
}

// 树形控件数据列表
const authList = ref([])

// 树形控件选择项
let checkedKeys = reactive<any>([])

// 获取树形控件元素
const getAuthList = (menuList: any) => {
  return menuList.map((item: any) => {
    // 根据树形控件规则返回值
    if (!item.children) {
      return {
        index: item.index,
        label: item.title,
      }
    } else {
      return {
        index: item.index,
        label: item.title,
        children: getAuthList(item.children),
      }
    }
  })
}

// 树形控件回调
const handleCheckChange = (
  data: Tree,
  checked: boolean,
  _childChecked: boolean,
) => {
  if (checked) {
    if (data.index != '/students' && checkedKeys.indexOf(data.index) == -1) {
      checkedKeys.push(data.index)
    }
  } else {
    if (checkedKeys.indexOf(data.index) !== -1) {
      checkedKeys.splice(checkedKeys.indexOf(data.index), 1)
    }
  }
}

// 给父组件返回设置后的值
const getMenus = () => {
  // 注意给authForm定义类型
  authForm.menus = checkedKeys
  return authForm
}

// 组件内部数据对外关闭的，别人不能访问
// 如果想让外部访问需要通过defineExpose方法对外暴露
// 父组件通过ref来获取
defineExpose({
  getMenus,
})

// 监听 `props.role` 的变化
// watch(() => props.role, (newVal) => {
//     if (newVal) {
//         authForm.name = newVal.name
//         authForm = reactive({ ...newVal })
//         checkedKeys = [...newVal.menus]
//     }
// })

onMounted(() => {
  console.log(props.role)

  // 获取树形控件元素赋值给数据列表来进行展示
  authList.value = getAuthList(menuList)

  // 将传过来的角色信息赋给 authForm
  authForm = reactive({ ...props.role })

  // 给树形控件选择项赋值
  // checkedKeys = props.role.menus
  // 修改 checkedKeys 不会影响原始的 props.role.menus
  checkedKeys = [...props.role.menus]
})
</script>

<style scoped></style>

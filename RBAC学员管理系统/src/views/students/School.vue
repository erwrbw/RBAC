<template>
  <div class="school_container">
    <div class="school_button">
      <el-button color="#626aef" type="primary" @click="handleAdd">
        添加学校
      </el-button>
    </div>
    <el-table class="school_table" :data="schoolList" style="width: 90%" border :highlight-current-row="true"
      height="458">
      <el-table-column type="index" :index="indexMethod" label="序号" width="54px" />
      <el-table-column prop="schoolname" label="学校名称" />
      <el-table-column label="操作">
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
    <el-pagination class="school_pagination" v-model:current-page="currentPage" v-model:page-size="pageSize"
      :page-sizes="[5, 10, 15, 20]" layout="total, sizes, prev, pager, next, jumper" :total="total"
      @size-change="handleSizeChange" @current-change="handleCurrentChange" />

    <!-- 添加学校弹窗 -->
    <el-dialog v-model="schoolFormVisible" title="添加学校" width="500px" style="height: 200px"
      :close-on-click-modal="false">
      <el-form :model="schoolForm" ref="schoolFormRef" style="width: 400px" label-width="100px" label-position="right"
        :rules="rules">
        <el-form-item label="学校名称" prop="schoolname" style="margin: 20px">
          <el-input v-model="schoolForm.schoolname" placeholder="请输入学校名称" />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="
            schoolForm._id == null
              ? addSchool(schoolFormRef)
              : updateSchool(schoolFormRef)
            ">
            确认
          </el-button>
          <el-button @click="schoolFormVisible = false">取消</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, nextTick } from 'vue'
import {
  ElMessage,
  ElMessageBox,
  type FormInstance,
  type FormRules,
} from 'element-plus'
import type { schoolInfoData } from '@/api/school/type'
import useSchoolStore from '@/store/modules/school'

// 自定义索引计算方法 (index 从0开始)
const indexMethod = (index: number) => {
  return (currentPage.value - 1) * pageSize.value + index + 1
}

const schoolStore = useSchoolStore()

// 当前页面
const currentPage = ref(1)
// 每页显示多少条数据
const pageSize = ref(10)
// 数据总条数
const total = ref(0)

// page-size 改变时触发
const handleSizeChange = (val: number) => {
  pageSize.value = val
  getSchoolList()
}
// current-page 改变时触发
const handleCurrentChange = (val: number) => {
  currentPage.value = val
  getSchoolList()
}

// 表单元素对象
const schoolFormRef = ref<FormInstance>()

// 控制表单弹窗
const schoolFormVisible = ref(false)

// 学校列表
const schoolList = ref<schoolInfoData[] | undefined>([])

// 表单元素
// @ts-ignore
let schoolForm = reactive<schoolInfoData | undefined>({
  schoolname: '',
})

// 校验规则
const rules = reactive<FormRules>({
  schoolname: [{ required: true, message: '请输入学校名称', trigger: 'blur' }],
})

// 编辑按钮回调
const handleEdit = (_id: string) => {
  schoolFormVisible.value = true
  schoolStore.findSchool(_id).then((response) => {
    Object.assign(schoolForm, response)
  })
}

// 删除按钮回调
const handleDelete = (_id: string) => {
  ElMessageBox.confirm('确认要删除此条数据吗?', 'Warning', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(() => {
    schoolStore.deleteSchool(_id).then(() => {
      getSchoolList()
      ElMessage({
        type: 'success',
        message: '删除成功',
      })
    })
  })
}

// 编辑学校
const updateSchool = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.validate((valid) => {
    if (valid) {
      schoolStore.updateSchool(schoolForm).then(() => {
        schoolFormVisible.value = false
        getSchoolList()
      })
    } else {
    }
  })
}

// 添加学校弹窗显示
const handleAdd = () => {
  schoolFormVisible.value = true
  nextTick(() => {
    // @ts-ignore
    schoolFormRef.value.resetFields()
  })
  // 每次弹窗显示之前先初始化一下user对象，防止编辑过后user对象内一直存储信息，_id不再为null，无法进行添加操作
  schoolForm.schoolname = ''
}

// 添加学校回调
const addSchool = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.validate((valid) => {
    if (valid) {
      schoolStore.addSchool(schoolForm).then(() => {
        schoolFormVisible.value = false
        getSchoolList()
      })
    } else {
    }
  })
}

// 获取学校列表
const getSchoolList = () => {
  schoolStore
    .getSchoolList({ page: currentPage.value, size: pageSize.value })
    .then((response) => {
      schoolList.value = schoolStore.schools
      total.value = response?.total as number
    })
}

onMounted(() => {
  getSchoolList()
})
</script>

<style scoped>
.school_button {
  margin: 40px;
}

.school_table {
  margin-left: 40px;
}

.school_pagination {
  margin: 40px;
}
</style>

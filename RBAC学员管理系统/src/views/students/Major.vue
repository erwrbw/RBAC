<template>
  <div class="major_container">
    <div class="major_button">
      <el-button color="#626aef" type="primary" @click="handleAdd">
        添加专业
      </el-button>
    </div>
    <el-table class="major_table" :data="majorList" style="width: 90%" border :highlight-current-row="true"
      height="458">
      <el-table-column type="index" :index="indexMethod" label="序号" width="54px" />
      <el-table-column prop="majorname" label="专业名称" />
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
    <el-pagination class="major_pagination" v-model:current-page="currentPage" v-model:page-size="pageSize"
      :page-sizes="[5, 10, 15, 20]" layout="total, sizes, prev, pager, next, jumper" :total="total"
      @size-change="handleSizeChange" @current-change="handleCurrentChange" />

    <!-- 添加学校弹窗 -->
    <el-dialog v-model="majorFormVisible" title="添加专业" width="500px" style="height: 200px"
      :close-on-click-modal="false">
      <el-form :model="majorForm" ref="majorFormRef" style="width: 400px" label-width="100px" label-position="right"
        :rules="rules">
        <el-form-item label="专业名称" prop="majorname" style="margin: 20px">
          <el-input v-model="majorForm.majorname" placeholder="请输入专业名称" />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="
            majorForm._id == null
              ? addMajor(majorFormRef)
              : updateMajor(majorFormRef)
            ">
            确认
          </el-button>
          <el-button @click="majorFormVisible = false">取消</el-button>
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
import type { majorInfoData } from '@/api/major/type'
import useMajorStore from '@/store/modules/major'

// 自定义索引计算方法 (index 从0开始)
const indexMethod = (index: number) => {
  return (currentPage.value - 1) * pageSize.value + index + 1
}

const majorStore = useMajorStore()

// 当前页面
const currentPage = ref(1)
// 每页显示多少条数据
const pageSize = ref(10)
// 数据总条数
const total = ref(0)

// page-size 改变时触发
const handleSizeChange = (val: number) => {
  pageSize.value = val
  getMajorList()
}
// current-page 改变时触发
const handleCurrentChange = (val: number) => {
  currentPage.value = val
  getMajorList()
}

// 表单元素对象
const majorFormRef = ref<FormInstance>()

// 控制表单弹窗
const majorFormVisible = ref(false)

// 用户列表
const majorList = ref<majorInfoData[] | undefined>([])

// 表单元素
// @ts-ignore
let majorForm = reactive<majorInfoData | undefined>({
  _id: null,
  majorname: '',
})

// 校验规则
const rules = reactive<FormRules>({
  majorname: [{ required: true, message: '请输入专业名称', trigger: 'blur' }],
})

// 编辑按钮回调
const handleEdit = (_id: string) => {
  majorFormVisible.value = true
  majorStore.findMajor(_id).then((response) => {
    Object.assign(majorForm, response)
  })
}

// 删除按钮回调
const handleDelete = (_id: string) => {
  ElMessageBox.confirm('确认要删除此条数据吗?', 'Warning', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(() => {
    majorStore.deleteMajor(_id).then(() => {
      getMajorList()
      ElMessage({
        type: 'success',
        message: '删除成功',
      })
    })
  })
}

// 编辑专业
const updateMajor = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.validate((valid) => {
    if (valid) {
      majorStore.updateMajor(majorForm).then(() => {
        majorFormVisible.value = false
        getMajorList()
      })
    } else {
    }
  })
}

// 添加专业弹窗显示
const handleAdd = () => {
  majorFormVisible.value = true
  nextTick(() => {
    // @ts-ignore
    majorFormRef.value.resetFields()
  })
  // 每次弹窗显示之前先初始化一下user对象，防止编辑过后user对象内一直存储信息，_id不再为null，无法进行添加操作
  // @ts-ignore
  majorForm._id = null
  majorForm.majorname = ''
}

// 添加专业回调
const addMajor = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.validate((valid) => {
    if (valid) {
      majorStore.addMajor(majorForm).then(() => {
        majorFormVisible.value = false
        getMajorList()
      })
    } else {
    }
  })
}

// 获取专业列表
const getMajorList = () => {
  majorStore
    .getMajorList({ page: currentPage.value, size: pageSize.value })
    .then((response) => {
      majorList.value = majorStore.majors
      total.value = response?.total as number
    })
}

onMounted(() => {
  getMajorList()
})
</script>

<style scoped>
.major_button {
  margin: 40px;
}

.major_table {
  margin-left: 40px;
}

.major_pagination {
  margin: 40px;
}
</style>

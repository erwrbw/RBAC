<template>
    <div class="student">
        <div class="student_button">
            <el-form>
                <el-form-item>
                    <el-button color="#626aef" type="primary" @click="handleAdd">
                        添加学员
                    </el-button>
                </el-form-item>
            </el-form>
            <el-form ref="searchFormRef" :inline="true" :model="studentSelectForm">
                <el-form-item>
                    <el-input v-model="studentSelectForm.name" placeholder="根据姓名查询" style="width: 140px"></el-input>
                </el-form-item>
                <el-form-item>
                    <el-select v-model="studentSelectForm.direction" placeholder="根据学习方向查询" style="width: 160px">
                        <el-option v-for="item in Doptions" :key="item._id" :label="item.name" :value="item._id" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-select v-model="studentSelectForm.class" placeholder="根据班级查询" style="width: 140px">
                        <el-option v-for="item in Coptions" :key="item._id" :label="item.classname" :value="item._id" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-select v-model="studentSelectForm.teacher_id" placeholder="根据授课教师查询" style="width: 160px">
                        <el-option v-for="item in Toptions" :key="item._id" :label="item.name" :value="item._id" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-select v-model="studentSelectForm.manager_id" placeholder="根据学管查询" style="width: 140px">
                        <el-option v-for="item in Moptions" :key="item._id" :label="item.name" :value="item._id" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button color="#626aef" type="primary" :icon="Search" @click="handleSearch">
                        查询
                    </el-button>
                    <el-button color="#626aef" style="margin-left: 20px" @click="handleReset">
                        重置
                    </el-button>
                </el-form-item>
            </el-form>
        </div>

        <!-- 学员表格 -->
        <el-table class="student_table" :data="studnetList" border style="width: 90%" height="460px">
            <!-- 展开行 -->
            <!-- <el-table-column type="expand" width="40px">
                <template #default="props">
                    <div class="expanded-content">
                        <p><strong>详细信息：</strong></p>
                        <p>
                            <strong>姓名:</strong>
                            {{ props.row.name }}
                        </p>
                        <p>
                            <strong>性别:</strong>
                            {{ dataFilter(props.row.gender, Geoptions) }}
                        </p>
                        <p>
                            <strong>学校:</strong>
                            {{ props.row.school }}
                        </p>
                        <p>
                            <strong>专业:</strong>
                            {{ props.row.major }}
                        </p>
                        <p>
                            <strong>年级:</strong>
                            {{ dataFilter(props.row.grade, Groptions) }}
                        </p>
                        <p>
                            <strong>学历:</strong>
                            {{ dataFilter(props.row.education, Eoptions) }}
                        </p>
                        <p>
                            <strong>学习方向:</strong>
                            {{ dataFilter(props.row.direction, Doptions) }}
                        </p>
                        <p>
                            <strong>身份证号码:</strong>
                            {{ props.row.id_number }}
                        </p>
                        <p>
                            <strong>联系电话:</strong>
                            {{ props.row.phone }}
                        </p>
                        <p>
                            <strong>家长姓名:</strong>
                            {{ props.row.parent }}
                        </p>
                        <p>
                            <strong>家长联系电话:</strong>
                            {{ props.row.parent_phone }}
                        </p>
                        <p>
                            <strong>家庭地址:</strong>
                            {{ props.row.address }}
                        </p>
                        <p>
                            <strong>QQ号:</strong>
                            {{ props.row.qq }}
                        </p>
                        <p>
                            <strong>所在班级:</strong>
                            {{ classDataFilter(props.row.class, Coptions) }}
                        </p>
                        <p>
                            <strong>入学时间:</strong>
                            {{ props.row.admission_date }}
                        </p>
                        <p>
                            <strong>授课教师:</strong>
                            {{ dataFilter(props.row.teacher_id, Toptions) }}
                        </p>
                        <p>
                            <strong>学管:</strong>
                            {{ dataFilter(props.row.manager_id, Moptions) }}
                        </p>
                        <p>
                            <strong>照片:</strong>
                            <el-image />
                        </p>
                        <p>
                            <strong>备注:</strong>
                            <span v-html="props.row.note"></span>
                        </p>
                    </div>
                </template>
</el-table-column> -->
            <el-table-column width="60px" align="center">
                <template #default="scope">
                    <el-button type="primary" size="small" circle @click="showDrawer(scope.row)">
                        <el-icon>
                            <View />
                        </el-icon> <!-- 使用Element图标 -->
                    </el-button>
                </template>
            </el-table-column>
            <el-table-column type="index" :index="indexMethod" label="序号" width="60px" />
            <el-table-column prop="name" label="学员姓名" />
            <el-table-column prop="direction" label="学习方向" width="120px">
                <template #default="props">
                    {{ dataFilter(props.row.direction, Doptions) }}
                </template>
            </el-table-column>
            <el-table-column prop="phone" label="联系电话" />
            <el-table-column prop="class" label="所在班级" width="120px">
                <template #default="props">
                    {{ classDataFilter(props.row.class, Coptions) }}
                </template>
            </el-table-column>
            <el-table-column prop="teacher_id" label="授课教师" width="100px">
                <template #default="props">
                    {{ dataFilter(props.row.teacher_id, Toptions) }}
                </template>
            </el-table-column>
            <el-table-column prop="manager_id" label="学管" width="100px">
                <template #default="props">
                    {{ dataFilter(props.row.manager_id, Moptions) }}
                </template>
            </el-table-column>
            <el-table-column prop="admission_date" label="入学时间" />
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

        <el-drawer v-model="drawer" :title="currentStudent?.name || '学员详情'" size="40%">
            <div v-if="currentStudent" class="student-detail">
                <el-descriptions :column="1" border>
                    <!-- 基本信息 -->
                    <el-descriptions-item label="姓名">{{ currentStudent.name || '-' }}</el-descriptions-item>
                    <el-descriptions-item label="性别">{{ dataFilter(currentStudent.gender, Geoptions) || '-'
                        }}</el-descriptions-item>
                    <el-descriptions-item label="学校">{{ currentStudent.school || '-' }}</el-descriptions-item>
                    <el-descriptions-item label="专业">{{ currentStudent.major || '-' }}</el-descriptions-item>

                    <!-- 学习信息 -->
                    <el-descriptions-item label="年级">{{ dataFilter(currentStudent.grade, Groptions) || '-'
                        }}</el-descriptions-item>
                    <el-descriptions-item label="学历">{{ dataFilter(currentStudent.education, Eoptions) || '-'
                        }}</el-descriptions-item>
                    <el-descriptions-item label="学习方向">{{ dataFilter(currentStudent.direction, Doptions) || '-'
                        }}</el-descriptions-item>
                    <el-descriptions-item label="所在班级">{{ classDataFilter(currentStudent.class, Coptions) || '-'
                        }}</el-descriptions-item>

                    <!-- 联系信息 -->
                    <el-descriptions-item label="联系电话">{{ currentStudent.phone || '-' }}</el-descriptions-item>
                    <el-descriptions-item label="QQ号">{{ currentStudent.qq || '-' }}</el-descriptions-item>
                    <el-descriptions-item label="身份证号">{{ currentStudent.id_number || '-' }}</el-descriptions-item>
                    <el-descriptions-item label="入学时间">{{ currentStudent.admission_date || '-' }}</el-descriptions-item>

                    <!-- 家庭信息 -->
                    <el-descriptions-item label="家长姓名">{{ currentStudent.parent || '-' }}</el-descriptions-item>
                    <el-descriptions-item label="家长电话">{{ currentStudent.parent_phone || '-' }}</el-descriptions-item>
                    <el-descriptions-item label="家庭地址">{{ currentStudent.address || '-' }}</el-descriptions-item>

                    <!-- 教务信息 -->
                    <el-descriptions-item label="授课教师">{{ dataFilter(currentStudent.teacher_id, Toptions) || '-'
                        }}</el-descriptions-item>
                    <el-descriptions-item label="学管">{{ dataFilter(currentStudent.manager_id, Moptions) || '-'
                        }}</el-descriptions-item>
                    <!-- 其他信息 -->
                    <el-descriptions-item label="照片">
                        <el-image v-for="(item, index) in currentStudent.pictures" :key="index"
                            style="width: 100px; height: 100px" :src="baseApi + '/upload/' + item"
                            :preview-src-list="getSrcList(currentStudent.pictures)" :zoom-rate="1.2" :max-scale="7"
                            :min-scale="0.2" :initial-index="0" fit="cover"></el-image>
                    </el-descriptions-item>
                    <el-descriptions-item label="备注">
                        <div v-html="currentStudent.note || '-'"></div>
                    </el-descriptions-item>
                </el-descriptions>
            </div>
        </el-drawer>
    </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance } from 'element-plus'
import useUserStore from '@/store/modules/user'
import type { userInfoData } from '@/api/user/type'
import type { roleInfoData } from '@/api/role/type'
import useRoleStore from '@/store/modules/role'
import type { studentInfoData, searchMapData } from '@/api/student/type'
import useClassStore from '@/store/modules/class'
import { Search } from '@element-plus/icons-vue'
import type { classInfoData } from '@/api/class/type'
import useStudentStore from '@/store/modules/student'
import { useRouter } from 'vue-router'

const userStore = useUserStore()
const roleStore = useRoleStore()
const classStore = useClassStore()
const studentStore = useStudentStore()

const $router = useRouter();

// 抽屉组件
const drawer = ref(false)

const currentStudent = ref<studentInfoData | null>(null) // 存储当前行数据

const showDrawer = (row: studentInfoData) => {
    currentStudent.value = row
    drawer.value = true
}

const baseApi = import.meta.env.VITE_APP_BASE_API

// 处理显示图片预览大图地址
const getSrcList = (imgList: string[] | undefined) => {
    return imgList?.map((item) => baseApi + '/upload/' + item)
}

// 校正序号
const indexMethod = (index: number) => {
    return (currentPage.value - 1) * pageSize.value + index + 1
}

// // 授课教师格式化
// const formateTeacher = (_row: any, _column: any, cellValue: string, _index: number) => {
//     let teacher = Toptions.value?.find((item) => item._id == cellValue)
//     return teacher?.name
// }
// // 学管格式化
// const formateManager = (_row: any, _column: any, cellValue: string, _index: number) => {
//     let manager = Moptions.value?.find((item) => item._id == cellValue)
//     return manager?.name
// }
// // 学习方向格式化
// const formateDirection = (_row: any, _column: any, cellValue: string, _index: number) => {
//     let direction = Doptions.value?.find((item) => item._id == cellValue)
//     return direction?.name
// }
// // 班级格式化
// const formateClass = (_row: any, _column: any, cellValue: string, _index: number) => {
//     let classs = Coptions.value?.find((item) => item._id == cellValue)
//     return classs?.classname
// }



// 格式化数据 (没value)
const dataFilter = (_id: string | undefined, options: any) => {
    let option = options?.find((item: { _id: string }) => item._id == _id) || {}
    // @ts-ignore
    return option.name
}

// 格式化班级数据 (没value)
const classDataFilter = (_id: string | undefined, options: any) => {
    let option = options?.find((item: { _id: string }) => item._id == _id) || {}
    // @ts-ignore
    return option.classname
}

interface filterData {
    _id: string
    name: string
}

// 当前页面
const currentPage = ref(1)
// 每页显示多少条数据
const pageSize = ref(10)
// 数据总条数
const total = ref(0)

// 学生列表
let studnetList = ref<studentInfoData[] | undefined>([])

// 用户列表
let userList = ref<userInfoData[] | undefined>([])

// 角色列表
let roleList = ref<roleInfoData[] | undefined>([])

// 角色为教师的id
let teacher_role_id = ref<string | undefined>('')

// 角色为学管的id
let manager_role_id = ref<string | undefined>('')

// 学习方向选择器数据列表
const Doptions = ref<filterData[] | undefined>([
    { _id: '1', name: 'web前端' },
    { _id: '2', name: 'Java' },
    { _id: '3', name: 'C/C++' },
    { _id: '4', name: '少儿编程' },
    { _id: '5', name: '产品经理' },
])

// 性别选择器数据
const Geoptions = ref<filterData[] | undefined>([
    { _id: '0', name: '男' },
    { _id: '1', name: '女' },
])

// 年级选择器数据
const Groptions = ref<filterData[] | undefined>([
    { _id: '1', name: '大一' },
    { _id: '2', name: '大二' },
    { _id: '3', name: '大三' },
    { _id: '4', name: '大四' },
    { _id: '5', name: '在校研究生' },
])

// 学历选择器数据
const Eoptions = ref<filterData[] | undefined>([
    { _id: '1', name: '专科' },
    { _id: '2', name: '本科' },
    { _id: '3', name: '硕士' },
    { _id: '4', name: '社会' },
])

// 班级选择器列表
let Coptions = ref<classInfoData[] | undefined>([])

// 授课教师选择器列表
let Toptions = ref<userInfoData[] | undefined>([])

// 学管选择器列表
let Moptions = ref<userInfoData[] | undefined>([])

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
let studentSelectForm = reactive<searchMapData | undefined>({
    name: '',
    direction: '',
    class: '',
    teacher_id: '',
    manager_id: '',
})

// page-size 改变时触发
const handleSizeChange = (val: number) => {
    pageSize.value = val
    // 因为调用需要传参所以再调用
    getStudentList()
}

// current-page 改变时触发
const handleCurrentChange = (val: number) => {
    currentPage.value = val
    getStudentList()
}

// 前往添加页面
const handleAdd = () => {
    $router.push('/student/update/-1')
}

// 前往编辑页面
const handleEdit = (_id: string) => {
    $router.push(`/student/update/${_id}`)
}

// 删除按钮回调
const handleDelete = (_id: string) => {
    ElMessageBox.confirm('确认要删除此条数据吗?', 'Warning', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
    }).then(() => {
        studentStore.deleteStudent(_id).then(() => {
            getStudentList()
            ElMessage({
                type: 'success',
                message: '删除成功',
            })
        })
    })
}

// 查询回调
const handleSearch = () => {
    getStudentList()
}

// 重置回调
const handleReset = () => {
    studentSelectForm.name = ''
    studentSelectForm.direction = ''
    studentSelectForm.class = ''
    studentSelectForm.teacher_id = ''
    studentSelectForm.manager_id = ''
}

// 获取学生列表
const getStudentList = () => {
    studentStore
        .getStudentList({
            page: currentPage.value,
            size: pageSize.value,
            searchMap: studentSelectForm,
        })
        .then((response) => {
            studnetList.value = studentStore.students
            total.value = response?.total as number
        })
}

// 获取班级列表
const getClassList = () => {
    classStore.getClassAll().then(() => {
        Coptions.value = classStore.classes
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
    getStudentList()
    getClassList()
    await getUserList()
})
</script>

<style scoped>
.student_button {
    margin: 40px;
    margin-bottom: 20px;
}

.student_table {
    margin-left: 40px;
}

.student_pagination {
    margin: 40px;
}

.el-pagination {
    margin: 40px;
}
</style>

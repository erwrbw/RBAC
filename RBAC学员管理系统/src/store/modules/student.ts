import { defineStore } from 'pinia'
import type {
  studentInfoData,
  studentListFormData,
  studentResponseData,
  getStudentListResponseData,
} from '@/api/student/type'
import {
  addStudent,
  updateStudent,
  findStudent,
  getStudentList,
  deleteStudent,
} from '@/api/student'
import type { StudentState } from '@/store/modules/types/type'

const useStudentStore = defineStore('Student', {
  state: (): StudentState => {
    return {
      students: [],
    }
  },
  actions: {
    // 获取学员(分页)
    async getStudentList(data: studentListFormData) {
      let result: getStudentListResponseData = await getStudentList(data)
      if (result.status == 0) {
        this.students = result.data?.data as studentInfoData[]
        return result.data
      } else {
        return Promise.reject(new Error(result.msg))
      }
    },
    // 添加学员
    async addStudent(data: studentInfoData) {
      let result: studentResponseData = await addStudent(data)
      if (result.status == 0) {
        return 'OK'
      } else {
        return Promise.reject(new Error(result.msg))
      }
    },
    // 根据id查学员
    async findStudent(_id: string) {
      let result: studentResponseData = await findStudent(_id)
      if (result.status == 0) {
        return result.data
      } else {
        return Promise.reject(new Error(result.msg))
      }
    },
    // 更新学员
    async updateStudent(data: studentInfoData) {
      let result: studentResponseData = await updateStudent(data)
      if (result.status == 0) {
        return 'OK'
      } else {
        return Promise.reject(new Error(result.msg))
      }
    },
    // 删除学员
    async deleteStudent(userId: string) {
      let result: studentResponseData = await deleteStudent(userId)
      if (result.status == 0) {
        return 'OK'
      } else {
        return Promise.reject(new Error(result.msg))
      }
    },
  },
})

export default useStudentStore

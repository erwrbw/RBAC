import { defineStore } from 'pinia'
import type {
  schoolInfoData,
  schoolListFormData,
  schoolResponseData,
  getSchoolListResponseData,
  getSchoolAllResponseData,
} from '@/api/school/type'
import {
  addSchool,
  getSchoolList,
  updateSchool,
  deleteSchool,
  findSchool,
  getSchoolAll,
} from '@/api/school'
import type { SchoolState } from '@/store/modules/types/type'

const useSchoolStore = defineStore('School', {
  state: (): SchoolState => {
    return {
      schools: [],
    }
  },
  actions: {
    // 获取所有学校
    async getSchoolAll() {
      let result: getSchoolAllResponseData = await getSchoolAll()
      if (result.status == 0) {
        this.schools = result.data as schoolInfoData[]
        return result.data
      } else {
        return Promise.reject(new Error(result.msg))
      }
    },
    // 获取学校(分页)
    async getSchoolList(data: schoolListFormData) {
      let result: getSchoolListResponseData = await getSchoolList(data)
      if (result.status == 0) {
        this.schools = result.data?.data as schoolInfoData[]
        return result.data
      } else {
        return Promise.reject(new Error(result.msg))
      }
    },
    // 添加学校
    async addSchool(data: schoolInfoData) {
      let result: schoolResponseData = await addSchool(data)
      if (result.status == 0) {
        return 'OK'
      } else {
        return Promise.reject(new Error(result.msg))
      }
    },
    // 根据id查学校
    async findSchool(_id: string) {
      let result: schoolResponseData = await findSchool(_id)
      if (result.status == 0) {
        return result.data
      } else {
        return Promise.reject(new Error(result.msg))
      }
    },
    // 更新学校
    async updateSchool(data: schoolInfoData) {
      let result: schoolResponseData = await updateSchool(data)
      if (result.status == 0) {
        return 'OK'
      } else {
        return Promise.reject(new Error(result.msg))
      }
    },
    // 删除学校
    async deleteSchool(userId: string) {
      let result: schoolResponseData = await deleteSchool(userId)
      if (result.status == 0) {
        return 'OK'
      } else {
        return Promise.reject(new Error(result.msg))
      }
    },
  },
})

export default useSchoolStore

import { defineStore } from 'pinia'
import type {
  classInfoData,
  classListFormData,
  classResponseData,
  getClassAllResponseData,
  getClassListResponseData,
} from '@/api/class/type'
import {
  addClass,
  updateClass,
  findClass,
  getClassList,
  deleteClass,
  getClassAll,
} from '@/api/class'
import type { ClassState } from '@/store/modules/types/type'

const useClassStore = defineStore('Class', {
  state: (): ClassState => {
    return {
      classes: [],
    }
  },
  actions: {
    // 获取所有班级
    async getClassAll() {
      let result: getClassAllResponseData = await getClassAll()
      if (result.status == 0) {
        this.classes = result.data as classInfoData[]
        return result.data
      } else {
        return Promise.reject(new Error(result.msg))
      }
    },
    // 获取班级(分页)
    async getClassList(data: classListFormData) {
      let result: getClassListResponseData = await getClassList(data)
      if (result.status == 0) {
        this.classes = result.data?.data as classInfoData[]
        return result.data
      } else {
        return Promise.reject(new Error(result.msg))
      }
    },
    // 添加班级
    async addClass(data: classInfoData) {
      let result: classResponseData = await addClass(data)
      if (result.status == 0) {
        return 'OK'
      } else {
        return Promise.reject(new Error(result.msg))
      }
    },
    // 根据id查班级
    async findClass(_id: string) {
      let result: classResponseData = await findClass(_id)
      if (result.status == 0) {
        return result.data
      } else {
        return Promise.reject(new Error(result.msg))
      }
    },
    // 更新班级
    async updateClass(data: classInfoData) {
      let result: classResponseData = await updateClass(data)
      if (result.status == 0) {
        return 'OK'
      } else {
        return Promise.reject(new Error(result.msg))
      }
    },
    // 删除班级
    async deleteClass(userId: string) {
      let result: classResponseData = await deleteClass(userId)
      if (result.status == 0) {
        return 'OK'
      } else {
        return Promise.reject(new Error(result.msg))
      }
    },
  },
})

export default useClassStore

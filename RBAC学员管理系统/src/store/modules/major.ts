import { defineStore } from 'pinia'
import type {
  majorInfoData,
  majorListFormData,
  majorResponseData,
  getMajorListResponseData,
  getMajorAllResponseData,
} from '@/api/major/type'
import {
  addMajor,
  updateMajor,
  findMajor,
  getMajorList,
  deleteMajor,
  getMajorAll,
} from '@/api/major'
import type { MajorState } from '@/store/modules/types/type'

const useMajorStore = defineStore('Major', {
  state: (): MajorState => {
    return {
      majors: [],
    }
  },
  actions: {
    // 获取所有专业
    async getMajorAll() {
      let result: getMajorAllResponseData = await getMajorAll()
      if (result.status == 0) {
        this.majors = result.data as majorInfoData[]
        return result.data
      } else {
        return Promise.reject(new Error(result.msg))
      }
    },
    // 获取专业(分页)
    async getMajorList(data: majorListFormData) {
      let result: getMajorListResponseData = await getMajorList(data)
      if (result.status == 0) {
        this.majors = result.data?.data as majorInfoData[]
        return result.data
      } else {
        return Promise.reject(new Error(result.msg))
      }
    },
    // 添加专业
    async addMajor(data: majorInfoData) {
      let result: majorResponseData = await addMajor(data)
      if (result.status == 0) {
        return 'OK'
      } else {
        return Promise.reject(new Error(result.msg))
      }
    },
    // 根据id查专业
    async findMajor(_id: string) {
      let result: majorResponseData = await findMajor(_id)
      if (result.status == 0) {
        return result.data
      } else {
        return Promise.reject(new Error(result.msg))
      }
    },
    // 更新专业
    async updateMajor(data: majorInfoData) {
      let result: majorResponseData = await updateMajor(data)
      if (result.status == 0) {
        return 'OK'
      } else {
        return Promise.reject(new Error(result.msg))
      }
    },
    // 删除专业
    async deleteMajor(userId: string) {
      let result: majorResponseData = await deleteMajor(userId)
      if (result.status == 0) {
        return 'OK'
      } else {
        return Promise.reject(new Error(result.msg))
      }
    },
  },
})

export default useMajorStore

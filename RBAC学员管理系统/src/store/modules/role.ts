import { defineStore } from 'pinia'

import { addRole, updateRole, getRoleList } from '@/api/role/index'

import type {
  roleInfoData,
  addRoleResponseData,
  getRoleListResponseData,
} from '@/api/role/type'

import type { RoleState } from './types/type'

let useRoleStore = defineStore('Role', {
  state: (): RoleState => {
    return {
      role: [],
    }
  },
  actions: {
    // 获取角色列表
    async getRoleList() {
      let result: getRoleListResponseData = await getRoleList()
      if (result.status == 0) {
        this.role = result.data
        return 'OK'
      } else {
        return Promise.reject(new Error(result.msg))
      }
    },

    // 添加角色
    async addRole(data: roleInfoData) {
      let result: addRoleResponseData = await addRole(data)
      if (result.status == 0) {
        return 'OK'
      } else {
        return Promise.reject(new Error(result.msg))
      }
    },

    // 更新角色
    async updateRole(data: roleInfoData) {
      let result: addRoleResponseData = await updateRole(data)
      if (result.status == 0) {
        return 'OK'
      } else {
        return Promise.reject(new Error(result.msg))
      }
    },
  },
})

export default useRoleStore

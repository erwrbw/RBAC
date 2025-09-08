import request from '@/utils/request'

import type {
  roleInfoData,
  getRoleListResponseData,
  addRoleResponseData,
} from '@/api/role/type'

enum API {
  ROLE_ADD_URL = '/manage/role/add',
  ROLE_LIST_URL = '/manage/role/list',
  ROLE_UPDATE_URL = '/manage/role/update',
}

// 添加角色接口
export const addRole = (data: roleInfoData) =>
  request.post<any, addRoleResponseData>(API.ROLE_ADD_URL, data)

// 获取角色接口
export const getRoleList = () =>
  request.get<any, getRoleListResponseData>(API.ROLE_LIST_URL)

// 更新角色接口
export const updateRole = (data: roleInfoData) =>
  request.post<any, addRoleResponseData>(API.ROLE_UPDATE_URL, data)

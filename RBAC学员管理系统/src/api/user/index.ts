import request from '@/utils/request'

import type {
  loginFormData,
  loginResponseData,
  pwdData,
  checkPwdResponseData,
  userAllResponseData,
  userListFormData,
  userInfoData,
  userListResponseData,
} from '@/api/user/type'

enum API {
  LOGIN_URL = '/login',
  LOGOUT_URL = '/logout',
  CHECK_PWD_URL = '/manage/user/pwd',
  UPDATE_PWD_URL = '/manage/user/pwd',
  USER_ALL_URL = '/manage/user/all',
  USER_LIST_URL = '/manage/user/list',
  USER_ADD_URL = '/manage/user/add',
  USER_FIND_URL = '/manage/user/find',
  USER_UPDATE_URL = '/manage/user/update',
  USER_DELETE_URL = '/manage/user/delete',
}

// 登录接口
export const reqLogin = (data: loginFormData) =>
  request.post<any, loginResponseData>(API.LOGIN_URL, data)

// 校验原密码接口
export const reqCheckPwd = (data: pwdData) =>
  request.post<any, checkPwdResponseData>(API.CHECK_PWD_URL, data)

// 修改密码接口
export const reqUpdatePwd = (data: pwdData) =>
  request.put<any, checkPwdResponseData>(API.UPDATE_PWD_URL, data)

// 退出登录接口
export const reqLogout = () => request.post<any, any>(API.LOGOUT_URL)

// 获取所有用户
export const reqUserAll = () =>
  request.get<any, userAllResponseData>(API.USER_ALL_URL)

// 获取所有用户(分页)
export const reqUserList = (data: userListFormData) =>
  request.post<any, userListResponseData>(API.USER_LIST_URL, data)

// 添加用户
export const reqUserAdd = (data: userInfoData) =>
  request.post<any, loginResponseData>(API.USER_ADD_URL, data)

// 编辑用户
export const reqUserUpdate = (data: userInfoData) =>
  request.post<any, loginResponseData>(API.USER_UPDATE_URL, data)

// 删除用户
export const reqUserDelete = (userId: string) =>
  request.post<any, loginResponseData>(API.USER_DELETE_URL, { userId })

// 根据id查用户
export const reqUserFind = (_id: string) =>
  request.get<any, loginResponseData>(API.USER_FIND_URL + `?_id=${_id}`)

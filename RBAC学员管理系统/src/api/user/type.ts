// 登录接口需要携带参数的数据类型
export interface loginFormData {
  username: string
  password: string
}

// 登录接口返回数据类型中data选项的数据类型(mock测试阶段)
// interface dataType {
//     token?: string | null
// }

// 登录接口返回数据类型
export interface loginResponseData {
  status: number
  data?: userInfoData
  msg?: string
}

export interface userRoleDate {
  _id: string
  name?: string
  menus: string[]
  create_time: number
  __v?: number
  auth_time?: string
  auth_name?: string
}

// 服务器返回用户信息中 data 的数据类型
export interface userInfoData {
  _id: string
  username: string
  name: string
  password: string
  phone: string
  role_id: string
  create_time?: number
  token?: string
  __v?: number
  role?: userRoleDate
}

// 服务器返回用户信息的数据类型
// export interface userInfoResponseData {
//     status: number,
//     data: userInfoData
// }

// 校验和修改密码携带参数类型
export interface pwdData {
  userId: string
  password: string
}

// 校验密码接口返回类型
export interface checkPwdResponseData {
  status: number
  data?: userInfoData
  msg?: string
}

// 校验密码接口返回类型
export interface checkPwdResponseData {
  status: number
  data?: userInfoData
  msg?: string
}

// 获取用户列表接口需要携带参数ts类型
export interface userListFormData {
  page: number
  size: number
}

// 用户列表data数据类型
export interface userListData {
  total: number
  data: userInfoData[]
  roles: []
}

// 获取所有用户接口返回数据类型
export interface userAllResponseData {
  status: number
  data?: userInfoData[]
  msg?: string
}

// 获取用户接口(分页)返回数据类型
export interface userListResponseData {
  status: number
  data?: userListData
  msg?: string
}

// 服务器返回学校信息中data选项的数据类型
export interface schoolInfoData {
  schoolname: string
  _id?: string
  __v?: number
  value?: string
}

// 获取学校列表接口需要携带参数ts类型
export interface schoolListFormData {
  page: number
  size: number
}

// 学校信息接口返回数据类
export interface schoolResponseData {
  status: number
  data?: schoolInfoData
  msg?: string
}

// 获取学校列表接口返回数据类
export interface getSchoolListResponseData {
  status: number
  data?: schoolListData
  msg?: string
}

// 获取所有学校列表接口返回数据类
export interface getSchoolAllResponseData {
  status: number
  data?: schoolInfoData[]
  msg?: string
}

// 学校列表 data 数据类型
export interface schoolListData {
  total: number
  data: schoolInfoData[]
}

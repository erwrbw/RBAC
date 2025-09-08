// 服务器返回专业信息中data选项的数据类型
export interface majorInfoData {
  majorname: string
  _id?: string
  __v?: number
  value?: string
}

// 获取专业列表接口需要携带参数ts类型
export interface majorListFormData {
  page: number
  size: number
}

// 专业信息接口返回数据类
export interface majorResponseData {
  status: number
  data?: majorInfoData
  msg?: string
}

// 获取专业列表接口返回数据类
export interface getMajorListResponseData {
  status: number
  data?: majorListData
  msg?: string
}

// 获取所有专业列表接口返回数据类
export interface getMajorAllResponseData {
  status: number
  data?: majorInfoData[]
  msg?: string
}

// 专业列表 data 数据类型
export interface majorListData {
  total: number
  data: majorInfoData[]
}

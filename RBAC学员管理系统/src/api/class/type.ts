// 服务器返回班级信息中data选项的数据类型
export interface classInfoData {
  classname?: string
  teacher_id: string
  manager_id: string
  _id?: string
  __v?: number
}

// 获取班级列表接口需要携带参数ts类型
export interface classListFormData {
  page: number
  size: number
  searchMap: searchMapData
}

// 班级条件查询中数据类型
export interface searchMapData {
  teacher_id: string
  manager_id: string
}

// 班级信息接口返回数据类
export interface classResponseData {
  status: number
  data?: classInfoData
  msg?: string
}

// 获取班级列表接口返回数据类
export interface getClassListResponseData {
  status: number
  data?: classListData
  msg?: string
}

// 获取所有班级列表接口返回数据类
export interface getClassAllResponseData {
  status: number
  data?: classInfoData[]
  msg?: string
}

// 班级列表 data 数据类型
export interface classListData {
  total: number
  data: classInfoData[]
}

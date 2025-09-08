// 服务器返回学员信息中data选项的数据类型
export interface studentInfoData {
    _id?: string | null
    name: string
    gender: string
    school?: string
    major?: string
    grade?: string
    education?: string
    direction: string
    id_number?: string
    phone: string
    parent?: string
    parent_phone?: string
    address?: string
    qq?: string
    class: string
    admission_date?: string
    teacher_id: string
    manager_id: string
    pictures?: string[]
    note?: string
    __v?: number
}

// 获取学员列表接口需要携带参数ts类型
export interface studentListFormData {
    page: number
    size: number
    searchMap: searchMapData
}

// 学员条件查询中数据类型
export interface searchMapData {
    name: string
    direction: string
    class: string
    teacher_id: string
    manager_id: string
}

// 学员信息接口返回数据类
export interface studentResponseData {
    status: number
    data?: studentInfoData
    msg?: string
}

// 获取学员列表接口返回数据类
export interface getStudentListResponseData {
    status: number
    data?: studentListData
    msg?: string
}

// 学员列表 data 数据类型
export interface studentListData {
    total: number
    data: studentInfoData[]
}

// 每月学生数量data数据类型
interface monthData {
    _id: string
    count: string
}

// 某一年每个月学生数量返回数据类型
export interface studentYearResponseData {
    status: string
    data: monthData[]
}

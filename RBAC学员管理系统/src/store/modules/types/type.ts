import type { userInfoData } from '@/api/user/type'
import type { roleInfoData } from '@/api/role/type'
import type { schoolInfoData } from '@/api/school/type'
import type { majorInfoData } from '@/api/major/type'
import type { classInfoData } from '@/api/class/type'
import type { studentInfoData } from '@/api/student/type'

// user小仓库数据 state 函数返回值类型
export interface UserState {
  // token: string | null
  user: userInfoData | null
  users: userInfoData[]
}

// role小仓库数据 state 函数返回值类型
export interface RoleState {
  role: roleInfoData[] | undefined
}

// school小仓库数据 state 函数返回值类型
export interface SchoolState {
  schools: schoolInfoData[] | undefined
}

// major小仓库数据 state 函数返回值类型
export interface MajorState {
  majors: majorInfoData[] | undefined
}

// class小仓库数据 state 函数返回值类型
export interface ClassState {
  classes: classInfoData[] | undefined
}

// student小仓库数据 state 函数返回值类型
export interface StudentState {
  students: studentInfoData[] | undefined
}


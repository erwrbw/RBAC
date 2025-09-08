import request from '@/utils/request'

import type {
  studentInfoData,
  getStudentListResponseData,
  studentResponseData,
  studentListFormData,
  studentYearResponseData,
} from './type'

enum API {
  STUDENT_ADD_URL = '/manage/student/add',
  STUDENT_LIST_URL = '/manage/student/list',
  STUDENT_UPDATE_URL = '/manage/student/update',
  STUDENT_FIND_URL = '/manage/student/find',
  STUDENT_DELETE_URL = '/manage/student/delete',
  STUDENT_FINDDATE_URL = '/manage/student/date',
}

// 添加学员
export const addStudent = (data: studentInfoData) =>
  request.post<any, studentResponseData>(API.STUDENT_ADD_URL, data)

// 获取学员列表 (分页)
export const getStudentList = (data: studentListFormData) =>
  request.post<any, getStudentListResponseData>(API.STUDENT_LIST_URL, data)

// 更新学员信息
export const updateStudent = (data: studentInfoData) =>
  request.post<any, studentResponseData>(API.STUDENT_UPDATE_URL, data)

// 根据id查学员
export const findStudent = (_id: string) =>
  request.get<any, studentResponseData>(API.STUDENT_FIND_URL + `?_id=${_id}`)

// 删除学员
export const deleteStudent = (studentId: string) =>
  request.post<any, studentResponseData>(API.STUDENT_DELETE_URL, { studentId })

// 查数量
export const findStudenDate = (year: string) =>
  request.post<any, studentYearResponseData>(API.STUDENT_FINDDATE_URL, { year })

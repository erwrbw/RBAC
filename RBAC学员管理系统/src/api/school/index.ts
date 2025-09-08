import request from '@/utils/request'

import type {
  schoolInfoData,
  getSchoolListResponseData,
  schoolResponseData,
  schoolListFormData,
  getSchoolAllResponseData,
} from './type'

enum API {
  SCHOOL_ADD_URL = '/manage/school/add',
  SCHOOL_LIST_URL = '/manage/school/list',
  SCHOOL_ALL_URL = '/manage/school/all',
  SCHOOL_UPDATE_URL = '/manage/school/update',
  SCHOOL_FIND_URL = '/manage/school/find',
  SCHOOL_DELETE_URL = '/manage/school/delete',
}

// 添加学校
export const addSchool = (data: schoolInfoData) =>
  request.post<any, schoolResponseData>(API.SCHOOL_ADD_URL, data)

// 获取学校列表 (分页)
export const getSchoolList = (data: schoolListFormData) =>
  request.post<any, getSchoolListResponseData>(API.SCHOOL_LIST_URL, data)

// 获取所有学校列表
export const getSchoolAll = () =>
  request.get<any, getSchoolAllResponseData>(API.SCHOOL_ALL_URL)

// 更新学校信息
export const updateSchool = (data: schoolInfoData) =>
  request.post<any, schoolResponseData>(API.SCHOOL_UPDATE_URL, data)

// 根据id查学校
export const findSchool = (_id: string) =>
  request.get<any, schoolResponseData>(API.SCHOOL_FIND_URL + `?_id=${_id}`)

// 删除学校
export const deleteSchool = (schoolId: string) =>
  request.post<any, schoolResponseData>(API.SCHOOL_DELETE_URL, { schoolId })

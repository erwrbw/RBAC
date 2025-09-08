import request from '@/utils/request'

import type {
  classInfoData,
  getClassListResponseData,
  classResponseData,
  classListFormData,
  getClassAllResponseData,
} from './type'

enum API {
  CLASS_ADD_URL = '/manage/class/add',
  CLASS_LIST_URL = '/manage/class/list',
  CLASS_ALL_URL = '/manage/class/all',
  CLASS_UPDATE_URL = '/manage/class/update',
  CLASS_FIND_URL = '/manage/class/find',
  CLASS_DELETE_URL = '/manage/class/delete',
}

// 添加班级
export const addClass = (data: classInfoData) =>
  request.post<any, classResponseData>(API.CLASS_ADD_URL, data)

// 获取所有班级列表
export const getClassAll = () =>
  request.get<any, getClassAllResponseData>(API.CLASS_ALL_URL)

// 获取班级列表 (分页)
export const getClassList = (data: classListFormData) =>
  request.post<any, getClassListResponseData>(API.CLASS_LIST_URL, data)

// 更新班级信息
export const updateClass = (data: classInfoData) =>
  request.post<any, classResponseData>(API.CLASS_UPDATE_URL, data)

// 根据id查班级
export const findClass = (_id: string) =>
  request.get<any, classResponseData>(API.CLASS_FIND_URL + `?_id=${_id}`)

// 删除班级
export const deleteClass = (classId: string) =>
  request.post<any, classResponseData>(API.CLASS_DELETE_URL, { classId })

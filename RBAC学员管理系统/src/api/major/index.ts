import request from '@/utils/request'

import type {
  majorInfoData,
  getMajorListResponseData,
  majorResponseData,
  majorListFormData,
  getMajorAllResponseData,
} from './type'

enum API {
  MAJOR_ADD_URL = '/manage/major/add',
  MAJOR_LIST_URL = '/manage/major/list',
  MAJOR_ALL_URL = '/manage/major/all',
  MAJOR_UPDATE_URL = '/manage/major/update',
  MAJORL_FIND_URL = '/manage/major/find',
  MAJOR_DELETE_URL = '/manage/major/delete',
}

// 添加专业
export const addMajor = (data: majorInfoData) =>
  request.post<any, majorResponseData>(API.MAJOR_ADD_URL, data)

// 获取专业列表 (分页)
export const getMajorList = (data: majorListFormData) =>
  request.post<any, getMajorListResponseData>(API.MAJOR_LIST_URL, data)

// 获取所有专业列表
export const getMajorAll = () =>
  request.get<any, getMajorAllResponseData>(API.MAJOR_ALL_URL)

// 更新专业信息
export const updateMajor = (data: majorInfoData) =>
  request.post<any, majorResponseData>(API.MAJOR_UPDATE_URL, data)

// 根据id查专业
export const findMajor = (_id: string) =>
  request.get<any, majorResponseData>(API.MAJORL_FIND_URL + `?_id=${_id}`)

// 删除专业
export const deleteMajor = (majorId: string) =>
  request.post<any, majorResponseData>(API.MAJOR_DELETE_URL, { majorId })

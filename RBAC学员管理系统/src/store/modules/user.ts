import { defineStore } from 'pinia'

import type {
  loginFormData,
  loginResponseData,
  userInfoData,
  userAllResponseData,
  userListFormData,
  userListResponseData,
} from '@/api/user/type'

import {
  reqLogin,
  reqUserAdd,
  reqUserAll,
  reqUserDelete,
  reqUserFind,
  reqUserList,
  reqUserUpdate,
} from '@/api/user/index'

import type { UserState } from './types/type'

let useUserStore = defineStore('User', {
  state: (): UserState => {
    const storedToken = localStorage.getItem('VUE3-TOKEN');
    const storedExpiration = localStorage.getItem('VUE3-TOKEN-EXPIRATION');

    // 检查是否过期
    if (storedToken && storedExpiration) {
      const expirationTime = new Date(storedExpiration).getTime();
      const currentTime = new Date().getTime();
      if (currentTime < expirationTime) {
        return {
          user: JSON.parse(storedToken),
          users: [],
        };
      } else {
        // token 已过期，清除存储信息
        localStorage.removeItem('VUE3-TOKEN');
        localStorage.removeItem('VUE3-TOKEN-EXPIRATION');
      }
    }

    return {
      user: null,
      users: [],
    };
  },
  actions: {
    // 登录
    async userLogin(data: loginFormData) {
      // 调用 api 方法发生登陆请求
      let result: loginResponseData = await reqLogin(data);
      if (result.status == 0) {
        this.user = result.data as userInfoData;

        // 设置过期时间为一分钟
        const expirationTime = new Date();
        expirationTime.setMinutes(expirationTime.getMinutes() + 1);

        // 本地持久化存储
        localStorage.setItem('VUE3-TOKEN', JSON.stringify(result.data));
        localStorage.setItem('VUE3-TOKEN-EXPIRATION', expirationTime.toISOString());

        return 'OK';
      } else {
        return Promise.reject(new Error(result.msg));
      }
    },

    // 退出登录
    async userLogout() {
      this.user = null;
      localStorage.removeItem('VUE3-TOKEN');
      localStorage.removeItem('VUE3-TOKEN-EXPIRATION');
    },

    // 获取用户列表
    async getUserAll() {
      let result: userAllResponseData = await reqUserAll();
      if (result.status == 0) {
        this.users = result.data as userInfoData[];
        return 'OK';
      } else {
        return Promise.reject(new Error(result.msg));
      }
    },

    // 获取用户列表(分页)
    async getUserList(data: userListFormData) {
      let result: userListResponseData = await reqUserList(data);
      if (result.status == 0) {
        this.users = result.data?.data as userInfoData[];
        return result.data;
      } else {
        return Promise.reject(new Error(result.msg));
      }
    },

    // 添加用户
    async addUser(data: userInfoData) {
      let result: loginResponseData = await reqUserAdd(data);
      if (result.status == 0) {
        return 'OK';
      } else {
        return Promise.reject(new Error(result.msg));
      }
    },

    // 编辑用户
    async updateUser(data: userInfoData) {
      let result: loginResponseData = await reqUserUpdate(data);
      if (result.status == 0) {
        return 'OK';
      } else {
        return Promise.reject(new Error(result.msg));
      }
    },

    // 删除用户
    async deleteUser(userId: string) {
      let result: loginResponseData = await reqUserDelete(userId);
      if (result.status == 0) {
        return 'OK';
      } else {
        return Promise.reject(new Error(result.msg));
      }
    },

    // 根据 id 查用户
    async findUser(_id: string) {
      let result: loginResponseData = await reqUserFind(_id);
      if (result.status == 0) {
        return result.data;
      } else {
        return Promise.reject(new Error(result.msg));
      }
    },
  },
});

export default useUserStore;    
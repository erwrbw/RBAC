import useUserStore from '@/store/modules/user'
import axios from 'axios'
import { ElMessage, ElLoading } from 'element-plus'

let request = axios.create({
  // baseURL: "/mock",

  // 真实接口 替换 mock接口
  // vite+vue3方式获取环境变量
  baseURL: import.meta.env.VITE_APP_BASE_API,
  timeout: 5000,
})

// 获取权限列表
const getMenus = () => {
  // 注意：useUserStore不能放在方法外面
  // vue - router中使用useStore的使用示例，如果放在外面的话，是在pinio挂载之前使用，这个时候是会出错的，但是在路由拦截方法里使用的话，这个时候是可以的！
  let userStore = useUserStore()
  const roleId = userStore.user?.role_id
  // 获取权限列表
  const userMenus = userStore.user?.role?.menus
  if (userStore.user?.username == 'admin') {
    return
  }
  request({
    url: '/menus',
    method: 'post',
    data: {
      roleId,
    },
  }).then((response) => {
    if (response.status == 0) {
      // 最新的权限列表
      const menus = response.data.menus
      // 先判断当前登录用户的权限列表和最新的权限列表长度是否相同，如果相等还需要判断里面的每个元素是否相同
      if (userMenus?.length == menus.length) {
        // 循环遍历当前登录用户的权限列表，同时判断每个元素是否在最新权限列表中存在，如果不存在证明被修改过
        userMenus?.forEach((item) => {
          if (menus.indexOf(item) === -1) {
            userStore.userLogout()
            ElMessage({
              message: '当前用户权限被修改，请重新登录',
              type: 'warning',
            })
            window.location.href = '/login'
          }
        })
      } else {
        userStore.userLogout()
        ElMessage({
          message: '当前用户权限被修改，请重新登录',
          type: 'warning',
        })
        window.location.href = '/login'
      }
    }
    return
  })
}

// 加载效果对象
const loading = {
  loadingInstance: null,
  open() {
    // 防止重叠多次
    if (this.loadingInstance == null) {
      // @ts-ignore
      this.loadingInstance = ElLoading.service({
        text: '拼命加载中...',
        background: 'rgba(0,0,0,0.5)',
        // 覆盖区
        target: '.main',
      })
    }
  },
  close() {
    if (this.loadingInstance != null) {
      //@ts-ignore
      this.loadingInstance.close()
    }
    // 重新置为空
    this.loadingInstance = null
  },
}

// 请求拦截器
request.interceptors.request.use(
  (config) => {
    if (config.url != '/menus' && config.url != '/login') {
      loading.open()
      getMenus()
    }
    return config
  },
  (error) => {
    loading.close()
    return Promise.reject(error)
  },
)

// 响应拦截器
request.interceptors.response.use(
  (response) => {
    loading.close()
    // 如果在每个组件里面。catch写错误提示信息比较麻烦，判断这个response里的status是否为1，看是否错误
    // if (response.status != 0) {
    //     ElMessage({
    //         type: 'warning',
    //         message: response.data.msg
    //     })
    // }
    return response.data
  },
  (error) => {
    loading.close()
    let msg = ''
    let status = error.response.status
    switch (status) {
      case 401:
        msg = 'token过期'
        break
      case 403:
        msg = '无法访问'
        break
      case 404:
        msg = '请求地址错误'
        break
      case 500:
        msg = '服务器错误'
        break

      default:
        msg = '断网了'
        break
    }
    ElMessage({
      message: msg,
      type: 'error',
    })
    return Promise.reject(error)
  },
)

export default request

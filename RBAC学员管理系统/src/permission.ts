import router from './router'

import pinia from './store'

import useUserStore from './store/modules/user'

let useStore = useUserStore(pinia)

router.beforeEach((to, _from, next) => {
  const user = useStore.user
  if (user && user._id) {
    if (to.path === '/login') {
      next({ path: '/' })
    } else {
      next()
    }
  } else {
    if (to.path === '/login') {
      next()
    } else {
      next({ path: '/login' })
    }
  }
})

// 当用户未登录时，不让访问非登录页面，应该回到登录页面进行登录，如果已登录，再访问登录页面则直接进入首页
// 采用 Vue Router 中的路由前置钩子函数（beforeEach），在前置中根据路由地址校验是否此路由是否允许访问。

// 没有传递 pinia 参数，导致报错
// const useStore = useUserStore(pinia)

// 如果你在 Vue 组件中使用 Pinia，Pinia 会自动注入，无需手动传递 pinia 参数。
// 但在组件外部，比如路由守卫、API 文件等情况下，你需要手动传入 pinia 实例，以确保 store 的正确初始化和使用。

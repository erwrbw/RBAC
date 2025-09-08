import { createApp } from 'vue'

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import zhCn from 'element-plus/es/locale/lang/zh-cn'

// import axios from 'axios'

import App from './App.vue'

import router from './router/index'

import pinia from './store/index'

import * as ElementPlusIconsVue from '@element-plus/icons-vue'

// 权限拦截
import './permission'

const app = createApp(App)

app.use(ElementPlus, {
  locale: zhCn,
})

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

// 测试 mock
// axios({
//   url: '/mock/login',
//   method: 'post',
//   data: {
//     username: 'test1',
//     password: 1234
//   }
// }).then(response => {
//   console.log('请求成功,返回数据', response.data);
//   const { token } = response.data.data
//   return axios({
//     url: '/mock/user/info',
//     method: 'get',
//     headers: {
//       token
//     }
//   })
// }).then(response => {
//   console.log('请求成功,返回数据', response.data);
// })
//   .catch(error => {
//     console.error('请求失败', error.response ? error.response.data : error.message);
//   });

app.use(ElementPlus)
app.use(router)
app.use(pinia)
app.mount('#app')

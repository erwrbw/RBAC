<template>
  <div>
    <router-view></router-view>
    <!-- <h1>测试axios</h1> -->
    <!-- <button @click="getUserInfo()">1</button> -->
  </div>
</template>

<script setup lang="ts">
// import request from "@/utils/request";
// import { reqLogin } from "@/api//user/index";

// import { onMounted } from "vue";

// let token = ''
// onMounted(() => {
//   request({
//     url: '/login',
//     method: 'post',
//     data: {
//       username: 'test1',
//       password: '1234'
//     }
//   }).then(response => {
//     console.log(response);
//     token = response.data.token
//   })
// })

// const getUserInfo = () => {
//   request({
//     url: '/user/info',
//     method: 'get',
//     headers: {
//       token
//     }
//   }).then(response => {
//     console.log('获取用户信息', response.data);
//   })
// }

// onMounted(() => {
//   reqLogin({ username: 'test1', password: '1234' }).then(response => {
//     console.log(response)
//   })
// })
</script>

<style scoped></style>

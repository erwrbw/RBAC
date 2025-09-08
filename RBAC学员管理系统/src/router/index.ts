import { createRouter, createWebHistory } from 'vue-router'

let router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      // 懒加载: 路由被访问时才加载组件
      component: () => import('@/views/login/index.vue'),
      name: 'login',
    },
    {
      path: '/',
      component: () => import('@/views/layout/index.vue'),
      name: 'layout',
      redirect: '/home',
      children: [
        {
          path: '/home',
          component: () => import('@/views/home/Home.vue'),
          name: 'home',
        },
        {
          path: '/user',
          component: () => import('@/views/user/User.vue'),
          name: 'user',
        },
        {
          path: '/role',
          component: () => import('@/views/role/Role.vue'),
          name: 'role',
        },
        {
          path: '/school',
          component: () => import('@/views/students/School.vue'),
          name: 'school',
        },
        {
          path: '/major',
          component: () => import('@/views/students/Major.vue'),
          name: 'major',
        },
        {
          path: '/class',
          component: () => import('@/views/students/Class.vue'),
          name: 'class',
        },
        {
          path: '/student',
          component: () => import('@/views/students/Student.vue'),
          name: 'student',
        },
        {
          path: '/student',
          component: () => import('@/views/students/Student.vue'),
          name: 'student',
        },
        {
          path: '/student/update/:_id',
          component: () => import('@/views/students/components/addStudent.vue'),
          name: 'student_update',
        },
      ],
    },
    {
      path: '/404',
      component: () => import('@/views/404/index.vue'),
      name: '404',
    },
    // 任意路由，配置中所有路由都没有配置上的时候展示的路由
    {
      path: '/:pathMatch(.*)*',
      redirect: '/404',
      name: 'any',
    },
  ],
})

export default router

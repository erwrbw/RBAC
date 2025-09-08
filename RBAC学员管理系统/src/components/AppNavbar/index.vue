<template>
  <div class="navbar">
    <el-menu
      active-text-color="#ffd04b"
      background-color="#545c64"
      class="el-menu-vertical-demo"
      :default-openeds="['/students']"
      :router="true"
      :default-active="$route.path"
      text-color="#fff"
    >
      <!-- 动态生成 -->
      <Menu :menuList="menuNodes"></Menu>
    </el-menu>
  </div>
</template>

<script setup lang="ts">
import Menu from './menu/index.vue'
import menuList from '@/config/menuConfig'
import type { menuChildrenData, menuData } from './type/type'
import useUserStore from '@/store/modules/user'
import { useRoute } from 'vue-router'

const $route = useRoute()
console.log($route.path)

const useStore = useUserStore()

// 判断是否拥有权限
const hasAuth = (item: menuData) => {
  const { index, isPublic } = item
  const menus = useStore.user?.role?.menus
  const username = useStore.user?.username

  // 1、当前登录的用户是否是超级管理员（admin）
  // 2、当前的item是否为公开的 (isPublic）
  // 3、当前登录的用户权限列表（menus）中是否包含 item 的 index
  if (username == 'admin' || isPublic || menus?.indexOf(index) != -1) {
    return true
  } else if (item.children) {
    // !! 转换为布尔值， 如果有children，在children数组中查找 menus 里面是否有数组中的 index ，如果有就返回
    return !!item.children.find(
      (child: menuChildrenData) => menus.indexOf(child.index) != -1,
    )
  } else {
    return false
  }
}

// 菜单项
let menuNodes: any[] = []

// 计算需要展示的菜单项
const getMenusNodes = () => {
  menuList.forEach((item) => {
    if (!item.children) {
      if (hasAuth(item)) {
        menuNodes.push(item)
      }
    } else {
      // 与当前用户匹配的二级菜单
      let tempArr: { title: string; index: string; icon: string }[] = []
      item.children.forEach((i) => {
        if (hasAuth(i)) {
          tempArr.push(i)
        }
      })
      // 不能直接连接数组，不是二级菜单
      let obj = { ...item, children: tempArr }
      menuNodes.push(obj)
    }
  })
}

getMenusNodes()
</script>

<style scoped></style>

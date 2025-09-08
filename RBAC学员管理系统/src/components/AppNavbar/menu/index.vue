<template>
  <div>
    <!-- 在vue3里面，v-if 的优先级比 v-for要高，如果同时使用 v-if 所使用的值是 v-for遍历出来的值，会报错 -->
    <!-- 嵌套一层 template 模版， 先 v-for 遍历，再 v-if 判断 -->
    <template v-for="item in menuList" :key="item.index">
      <!-- 一级菜单 -->
      <el-menu-item v-if="!item.children" :index="item.index">
        <!-- 显示菜单文字 -->
        <template #title>
          <el-icon>
            <component :is="item.icon" />
          </el-icon>
          <span>{{ item.title }}</span>
        </template>
      </el-menu-item>
      <!-- 有children -->
      <el-sub-menu v-if="item.children" :index="item.index">
        <template #title>
          <el-icon>
            <component :is="item.icon" />
          </el-icon>
          <span>{{ item.title }}</span>
        </template>
        <!-- 递归生成二级菜单 -->
        <Menu :menuList="item.children"></Menu>
      </el-sub-menu>
    </template>
  </div>
</template>

<script lang="ts">
// 因为递归组件必须要有名称，所以使用vue2的写法给当前组件起一个名字(使用setup报错)
export default {
  name: 'Menu',
  // 注意是props传值，不是prop
  props: ['menuList'],
}
</script>

<style scoped></style>

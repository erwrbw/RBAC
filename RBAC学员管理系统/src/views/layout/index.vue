<template>
  <div>
    <!-- 头部区域 -->
    <AppHeader />
    <!-- 左侧导航区域 -->
    <AppNavbar />
    <!-- 右侧主区域 -->
    <AppMain />
  </div>
</template>

<script setup lang="ts">
import AppHeader from '@/components/AppHeader/index.vue'
import AppMain from '@/components/AppMain/index.vue'
import AppNavbar from '@/components/AppNavbar/index.vue'
</script>

<style scoped>
.header {
  background-color: #2a3c4d;
  position: absolute;
  left: 0;
  top: 0;
  right: 0;
  height: 50px;
  line-height: 50px;
}

.navbar {
  background-color: #545c64;
  position: absolute;
  left: 0;
  top: 50px;
  bottom: 0;
  width: 230px;
  overflow-y: auto;
}

.main {
  position: absolute;
  top: 50px;
  left: 230px;
  right: 0;
  bottom: 0;
  overflow-y: auto;
}
</style>

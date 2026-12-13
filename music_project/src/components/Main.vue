<!--
 * @Author: zyl
 * @Date: 2024-05-13 16:15:48
 * @LastEditors: zyl ater_lzp@tom.com
 * @LastEditTime: 2024-05-13 16:21:01
 * @FilePath: \final-project_2024\2024上半学期期末项目\项目源码\musicproject\src\components\Main.vue
-->
<template>
  <div class="main">
    <HeaderMunu></HeaderMunu>
    <router-view></router-view>
  </div>
</template>
<script setup lang="ts">
import HeaderMunu from "./HeaderMunu.vue";
</script>
<style scoped>
.el-main {
  width: 100%;
  padding: 0;
}
.main {
  min-height: 85vh;
}
</style>
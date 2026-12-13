<!--
 * @Author: zyl
 * @Date: 2024-06-15 18:35:04
 * @LastEditors: zyllin 1210928465@qq.com
 * @LastEditTime: 2024-06-26 20:18:14
 * @FilePath: \final-project_2024\2024上半学期期末项目\项目源码\music_project\src\components\MyMusic_Main.vue
-->
<template>
  <div id="my_music_main">
    <el-main>
      <MyMusic_Memu />
      <router-view> </router-view>
    </el-main>
  </div>
</template>

<script setup lang="ts">
import MyMusic_Memu from './MyMusic_Memu.vue'
</script>

<style scoped>
#my_music_main {
  width: 100%;
}

.el-main {
  width: 100%;
  padding: 0;
  /* min-height: 85vh; */ 
  padding: 0;
}
</style>
<!--
 * @Author: zyl
 * @Date: 2024-05-12 09:44:10
 * @LastEditors: zyllin 1210928465@qq.com
 * @LastEditTime: 2024-06-26 20:29:21
 * @FilePath: \final-project_2024\2024上半学期期末项目\项目源码\music_project\src\components\HeaderMunu.vue
-->
<template>
  <el-row class="bgColor">    
    <el-col :xs="24" :sm="20" :md="18" :lg="16" style="padding-left: 20px">
      <el-menu :default-active="activeIndex" class="el-menu-demo bgColor" mode="horizontal" background-color="#F5F5F5"
        text-color="#000000" active-text-color="#2196F3" router >
        <el-menu-item index="/home">推荐</el-menu-item>
        <el-menu-item index="/home/rank">排行榜</el-menu-item>
        <el-menu-item index="/home/songsheet">歌单</el-menu-item>
        <el-menu-item index="/home/artist">歌手</el-menu-item>
        <el-menu-item index="/home/mv">mv</el-menu-item>
      </el-menu>
    </el-col>
    <el-col class="hidden-xs-only" :sm="2" :md="5" :lg="8"></el-col>
  </el-row>
</template>

<script setup>
import { useRoute } from "vue-router";
import { ref } from "vue";
const activeIndex = ref("/home");
const route = useRoute();
activeIndex.value = route.fullPath;
</script>

<style scoped>
.el-menu {
  height: 40px;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.el-menu .el-menu-item {
  margin: 0 5px;
}

.bgColor {
  background-color:#eaeaea !important;
}
</style>
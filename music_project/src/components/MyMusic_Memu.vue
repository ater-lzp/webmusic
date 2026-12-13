<!--
 * @Author: zyl
 * @Date: 2024-06-15 18:35:04
 * @LastEditors: zyllin 1210928465@qq.com
 * @LastEditTime: 2024-06-26 20:30:45
 * @FilePath: \final-project_2024\2024上半学期期末项目\项目源码\music_project\src\components\MyMusic_Memu.vue
-->
<template>
    <div id="my_music_memu" >
        <el-row class="bg bgColor" >            
            <el-col :xs="24" :sm="20" :md="18" :lg="15" >
                <el-menu :default-active="activeIndex" class="el-menu-demo bgColor" mode="horizontal" router
                    background-color="#F5F5F5" text-color="#000000" active-text-color="#2196F3">
                    <el-menu-item index="/mymusic/collect">我喜欢</el-menu-item>
                    <el-menu-item index="/mymusic/playhistory">播放历史</el-menu-item>
                    <el-menu-item index="/mymusic/createplaylist">我创建的歌单</el-menu-item>
                </el-menu>
            </el-col>
            <el-col class="hidden-xs-only" :sm="4" :md="6" :lg="9"></el-col>
        </el-row>
    </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
const activeIndex = ref("/mymusic/collect");
</script>

<style scoped>
#my_music_memu {
    margin: 0;
    padding: 0;
}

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
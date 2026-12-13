<!--
 * @Author: zyl
 * @Date: 2024-05-11 21:04:23
 * @LastEditors: zyl ater_lzp@tom.com
 * @LastEditTime: 2024-05-12 15:40:38
 * @FilePath: \004-Node.JS\音乐_nodejs项目\musicproject\src\views\Home.vue
-->
<template>
  <div class="common-layout">
    <el-container direction="vertical">
      <Headers></Headers>
      <Main></Main>
      <Footer></Footer>
    </el-container>
  </div>
</template>

<script setup>
import Headers from "../components/Header.vue";
import Main from "../components/Main.vue";
import Footer from "../components/Footer.vue";

</script>

<style></style>
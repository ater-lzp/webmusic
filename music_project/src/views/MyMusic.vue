<template>
  <div class="common-layout">
    <el-container direction="vertical">
      <Headers></Headers>
      <MyMusic_Main />
      <Footer></Footer>
    </el-container>
  </div>
</template>

<script setup>
import Headers from '../components/Header.vue'
import MyMusic_Main from '../components/MyMusic_Main.vue'
import Footer from '../components/Footer.vue'
</script>

<style scoped></style>
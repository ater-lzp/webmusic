<template>
  <div id="app">
    <el-backtop>
    </el-backtop>
    <Aplayer/>
    <router-view></router-view>
  </div>
</template>
<script setup lang="ts">
import Aplayer from "./components/Aplayer.vue";
import { onMounted } from "vue";
import { use_is_login } from "./ts/login";
import { useStore } from 'vuex'
const store = useStore()
onMounted(() => {
  use_is_login(store, () => { })
})
</script>
<style scoped>
#app {
  margin: 0;
  padding: 0;
}
</style>
<!--
 * @Author: zyl
 * @Date: 2024-05-30 08:40:22
 * @LastEditors: zyllin 1210928465@qq.com
 * @LastEditTime: 2024-06-26 20:04:36
 * @FilePath: \final-project_2024\2024上半学期期末项目\项目源码\music_project\src\views\Follow.vue
-->
<template>
  <div class="common-layout" v-loading.lock="loading" element-loading-text="加载中...">
    <el-container direction="vertical">
      <Headers></Headers>
      <el-main>
        <div class="bg">
          <div id="follow">
            <h1>关注的歌手</h1>
            <el-empty description="没有数据" v-if="!singer_list?.length" />
            <Artist_list :singers="singer_list" :current="current" :limit="limit" :total="total"
              :change_current="change_current" v-else />
          </div>
        </div>
      </el-main>
      <Footer></Footer>
    </el-container>
  </div>
</template>

<script lang="ts" setup>
import Headers from '../components/Header.vue'
import Footer from '../components/Footer.vue'
import Artist_list from "../components/home/Artist/Artist_list.vue";
import { use_get_singer_list, use_get_singer_list_total } from '../ts/follow'
import { singer } from '../ts/request.ts'
import { onMounted, ref, Ref } from 'vue';
let current: Ref<number> = ref(1)
let limit: Ref<number> = ref(20)
const user_id = Number(localStorage.getItem('user_id'))    //用户id
const loading = ref(true)
let singer_list: Ref<singer[]> = ref([])
let total: Ref<number> = ref(0)

onMounted(async () => {
  get_data()
})
const change_current = async (page: number) => {
  current.value = page
  get_data()
}

const get_data = async () => {
  try {
    singer_list.value = await use_get_singer_list(user_id, current.value, limit.value)
  } catch (err) {
    console.log(err); return
  }
  try {
    total.value = await use_get_singer_list_total(user_id)
    console.log(total.value);
  } catch (err) { console.log(err); }
  loading.value = false
}

</script>

<style scoped>
#follow {
  margin: 0 auto;
  width: 70%;
  box-shadow: 0 0 1px 1px lightgray;
  padding: 10px;
  min-height: 720px;
  background-color: white;
}

#follow h1 {
  text-align: center;
}

.el-main {

  padding: 0;
}
</style>
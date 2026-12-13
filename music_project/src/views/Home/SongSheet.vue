<!--
 * @Author: zyl
 * @Date: 2024-05-12 14:59:22
 * @LastEditors: zyllin 1210928465@qq.com
 * @LastEditTime: 2024-06-26 19:19:41
 * @FilePath: \final-project_2024\2024上半学期期末项目\项目源码\music_project\src\views\Home\SongSheet.vue
-->
<template>
  <div id="song_sheet" v-loading.lock="loading" element-loading-text="加载中..." class='bg'>
    <el-tabs type="border-card" tabPosition="left" class="tabs" @tab-change="handleClick" v-model="activeTab">
      <el-tab-pane class="el-tab-pane" v-for=" { category_id, category_name } in categories" :name="category_id"
        :label="category_name" >

        <Song_sheet_list :playlists="playlists" :total="total" :limit="limit" :current="current"
          :change_current="change_current" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup lang="ts">
import Song_sheet_list from "../../components/home/SongSheet/Song_sheet_list.vue";

import { onMounted, ref, Ref } from "vue";
// hooks
import { get_categories, get_playlist, get_total } from "../../ts/Song_sheet/get_datalist";
import { playlist, category } from "../../ts/request";
// 数据
const categories: Ref<category[]> = ref([]) //定义分类列表
const playlists: Ref<playlist[]> = ref([]) //定义歌单列表
const activeTab: Ref<number> = ref(0) //定义激活的tab
const current: Ref<number> = ref(1) //定义当前分页
const limit: number = 16 //定义分页数量
const total: Ref<number> = ref(0) //歌单总数
const category_id: Ref<number> = ref(0) //定义当前分类id 
const loading = ref(true)
// 首页加载项
onMounted(async () => {
  // 首页获取分类列表
  try { categories.value = await get_categories() }
  catch (error) { console.log(error); }
  category_id.value = categories.value[0].category_id
  // 设置第一个为激活状态
  activeTab.value = category_id.value
  try { //获取歌单列表
    playlists.value = await get_playlist(category_id.value, current.value, limit)
  } catch (error) { console.log(error); }
  try { //获取歌单总数
    total.value = await get_total(category_id.value)
  } catch (error) { console.log(error); }
  loading.value = false
})

// 切换歌单分类
const handleClick = async (id: number) => {
  loading.value = true
  current.value = 1 //重置分页
  category_id.value = id
  try {
    playlists.value = await get_playlist(category_id.value, current.value, limit)
  } catch (error) { console.log(error); }
  try { //获取分类对应的总歌单数量
    total.value = await get_total(category_id.value as number)
  } catch (error) { console.log(error); }
  loading.value = false
}

//切换分页器
const change_current = async (page: number) => {
  loading.value = true
  current.value = page
  try {
    playlists.value = await get_playlist(category_id.value, current.value, limit)
  } catch (error) { console.log(error); }
  loading.value = false
}
</script>

<style scoped>
#song_sheet {
  width: 100%;
}

#song_sheet>.tabs {
  margin: auto
}

#song_sheet .el-tab-pane {
  display: flex;
  flex-direction: column;
  align-items: center;
}
</style>

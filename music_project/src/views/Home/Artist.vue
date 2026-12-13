<!--
 * @Author: zyl
 * @Date: 2024-05-12 14:59:22
 * @LastEditors: zyllin 1210928465@qq.com
 * @LastEditTime: 2024-06-26 19:18:09
 * @FilePath: \final-project_2024\2024上半学期期末项目\项目源码\music_project\src\views\Home\Artist.vue
-->
<template>
  <div id="Artist" v-loading.lock="loading" element-loading-text="加载中..." class='bg'>
    <el-tabs type="border-card" tab-position="left" class="tabs" @tab-change="handleClick" v-model="activeTab">
      <el-tab-pane class="tab-pane" v-for=" { category_id, category_name } in categories" :label="category_name"
        :name="category_id" :key="category_id" >
        <Artist_list :singers="singers" :total="total" :limit="limit" :current="current"
          :change_current="change_current"></Artist_list>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<script setup lang="ts">
// 模块
import Artist_list from "../../components/home/Artist/Artist_list.vue";
// vue hooks
import { ref, Ref, onMounted } from "vue";
// hooks
import { get_categories, get_total, get_singers } from "../../ts/Artist/get_datalist";
import { category, singer } from "../../ts/request";
// 数据
const current: Ref<number> = ref(1)
const limit = 24
const categories: Ref<category[]> = ref([])
const singers: Ref<singer[]> = ref([])
const activeTab: Ref<number> = ref(0)
const total: Ref<number> = ref(0)
const category_id: Ref<number> = ref(0)
const loading = ref(true)
// 首页加载项
onMounted(async () => {
  try {
    categories.value = await get_categories()
  } catch (error) { console.log(error); }
  category_id.value = categories.value[0].category_id
  activeTab.value = category_id.value
  try {
    singers.value = await get_singers(category_id.value, current.value, limit)
  } catch (error) { console.log(error); }
  try {
    total.value = await get_total(category_id.value)
  } catch (error) { console.log(error); }
  loading.value = false
})

// 切换分类
const handleClick = async (id: number) => {
  loading.value = true
  current.value = 1 //重置分页  
  category_id.value = id
  try {
    singers.value = await get_singers(category_id.value, current.value, limit)
  } catch (error) { console.log(error); }
  try {
    total.value = await get_total(category_id.value)
  } catch (error) { console.log(error); }
  loading.value = false
}
// 切换分页
const change_current = async (page: number) => {
  loading.value = true
  current.value = page
  try {
    singers.value = await get_singers(category_id.value, current.value, limit)
  } catch (error) { console.log(error); }
  loading.value = false
}
</script>

<style scoped>
#Artist {
  width: 100%;
}

#Artist .tabs {
  margin: auto
}

#Artist .tab-pane {
  display: flex;
  flex-direction: column;
  align-items: center;
}
</style>
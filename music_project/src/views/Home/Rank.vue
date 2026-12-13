<!--
 * @Author: zyl
 * @Date: 2024-05-30 08:40:22
 * @LastEditors: zyllin 1210928465@qq.com
 * @LastEditTime: 2024-06-26 19:19:53
 * @FilePath: \final-project_2024\2024上半学期期末项目\项目源码\music_project\src\views\Home\Rank.vue
-->
<template>
  <div id="rank" class='bg'>
    <el-tabs v-model="activeName" type="border-card" class="tabs" tabPosition="left" @tab-change="handleClick">
      <el-tab-pane v-for="({ name, title, data: { list, limit } }, index) in datalist" :key="index" :name="name" id="1"
        :label="title" v-loading.lock="loading" element-loading-text="加载中...">
        <music_list :datalist="list" :current="current" :limit="limit" :router="router"></music_list>
        <el-pagination background layout="prev, pager, next" :total="4" :page-size="1" class="paging"
          @current-change="current_page" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<script setup lang="ts">
import { datalist, get_hot, get_improve, get_new } from "../../ts/Rank/get_datelist";
import { onMounted, ref, Ref } from "vue";
import music_list from "../../components/Music_list.vue";
import { useRouter } from "vue-router";
const router = useRouter()
// 加载效果
const loading = ref(true)


onMounted(async () => {
  // 进入时加载热歌榜
  try {
    await get_hot()
  } catch (error) { console.log(error); }
  loading.value = false
})
// element-tabs
const activeName = ref('hot')
// 点击切换排行
const current_list: Ref<string> = ref('hot')
const handleClick = async (name: string) => {
  loading.value = true
  current_list.value = name
  current.value = 1
  switch (name) {
    case 'hot':
      try {
        await get_hot()
      } catch (error) { console.log(error); }
      break;
    case 'new':
      try {
        await get_new()
      } catch (error) { console.log(error); }

      break;
    case 'improve':
      try {
        await get_improve()
      } catch (error) { console.log(error); }

      break;
  }
  loading.value = false
}
// 当前页面
const current: Ref<number> = ref(1)
// 点击切换分页
const current_page = (page: number) => {
  loading.value = true
  current.value = page
  switch (current_list.value) {
    case 'hot':
      const { data: { limit: hot_limit } } = datalist[0]
      get_hot(current.value, hot_limit)
      break;
    case 'new':
      const { data: { limit: new_limit } } = datalist[1]
      get_new(current.value, new_limit)
      break;
    case 'improve':
      const { data: { limit: improve_limit } } = datalist[2]
      get_improve(current.value, improve_limit)
      break;
  }
  loading.value = false
}
</script>
<style scoped>
#rank {
  width: 100%;
}

#rank>.tabs {
  margin: auto
}

#rank .el-tab-pane {
  display: flex;
  flex-direction: column;
  align-items: center;
}
</style>
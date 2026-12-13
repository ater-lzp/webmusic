<!--
 * @Author: zyl
 * @Date: 2024-05-31 11:59:11
 * @LastEditors: zyllin 1210928465@qq.com
 * @LastEditTime: 2024-07-03 16:14:40
 * @FilePath: \final-project_2024\2024上半学期期末项目\项目源码\music_project\src\views\Search.vue
-->
<template>
    <div id="Search_content">
        <el-container direction="vertical">
            <Header :keyword="keyword"></Header>
            <el-main class="main">
                <el-tabs type="border-card" @tab-change="handleClick" v-model="activeTab" class="tabs">
                    <el-tab-pane label="歌曲" name="music" class="tab">
                        <!-- 歌曲 -->
                        <el-empty description="哎呦，没有搜索结果" v-if="!musics.length" />
<template v-else>
    <music_list :datalist="musics" :current="current" :limit="limit" :router="router" />
                        <el-pagination background layout="prev, pager, next" :total="total" :page-size="limit"
                            :current-page="current" @current-change="change_current" />
</template>
                       
                    </el-tab-pane>
                    <el-tab-pane label="歌手" name="singer">
                        <!-- 歌手 -->
                        <el-empty description="哎呦，没有搜索结果" v-if="!singers.length" />
                        <Artist_list  v-else :singers="singers" :total="total" :limit="limit" :current="current"
                            :change_current="change_current" />
                    </el-tab-pane>
                    <el-tab-pane label="歌单" name="playlist">
                        <!-- 歌单 -->
                        <el-empty description="哎呦，没有搜索结果" v-if="!playlists.length" />
                        <Song_sheet_list v-else :playlists="playlists" :total="total" :limit="limit" :current="current"
                            :change_current="change_current" />
                    </el-tab-pane>
                    <el-tab-pane label="MV" name="mv">
                        <!-- mv -->
                        <el-empty description="哎呦，没有搜索结果" v-if="!mvs.length" />
                        <Mv_list v-else :mvs="mvs" :total="total" :current="current" :limit="limit"
                            :change_current="change_current" />
                    </el-tab-pane>
                    <el-tab-pane label="专辑" name="album">
                        <!-- 专辑 -->
                        <el-empty description="哎呦，没有搜索结果" v-if="!albums.length" />
                        <Album_list v-else :albums="albums" :total="total" :current="current" :limit="limit"
                            :change_current="change_current" />
                            
                    </el-tab-pane>
                    <el-tab-pane label="用户" name="user">
                        <!-- 用户 -->
                        <el-empty description="哎呦，没有搜索结果" v-if="!users.length" />
                        <Users_list v-else :userslist="users" :total="total" :current="current" :limit="limit"
                            :change_current="change_current" />
                    </el-tab-pane>
                </el-tabs>
            </el-main>
            <Footer></Footer>
        </el-container>
    </div>
</template>

<script setup lang="ts">
import Header from "../components/Header.vue";
import Footer from "../components/Footer.vue";
import Music_list from "../components/Music_list.vue";
import Artist_list from "../components/home/Artist/Artist_list.vue";
import Mv_list from "../components/home/Mv/Mv_list.vue";
import Song_sheet_list from "../components/home/SongSheet/Song_sheet_list.vue";
import Album_list from "../components/home/Album_list.vue";
import Users_list from '../components/home/Users/Users_list.vue'
import { album, singer, playlist, mv, music, user } from "../ts/request";
import { useRoute, useRouter } from "vue-router";
import { Ref, ref, onMounted, watch } from "vue";
import { use_get_album_list, use_get_music_list, use_get_mv_list, use_get_playlist_list, use_get_singer_list, use_get_album_total, use_get_music_total, use_get_mv_total, use_get_playlist_total, use_get_singer_total, use_get_user_list, use_get_user_total } from "../ts/Search/get_datalist";
const router = useRouter()
const route = useRoute()
// 数据配置项
const albums: Ref<album[]> = ref([]) //初始专辑列表
const singers: Ref<singer[]> = ref([]) //初始歌手列表
const playlists: Ref<playlist[]> = ref([])//初始歌单列表
const mvs: Ref<mv[]> = ref([]) //初始mv列表
const musics: Ref<music[]> = ref([]) //初始歌曲列表
const users: Ref<user[]> = ref([])
// 页面配置项
const keyword: Ref<string> = ref(route.query.keyword as string) //搜索关键字
const activeTab: Ref<string> = ref('music') //搜索类型(tab
const current: Ref<number> = ref(1) //当前页面
const limit: Ref<number> = ref(0) //每页分页数量
const total: Ref<number> = ref(0)
// 侦听当前路由的改变
watch(route, (new_route) => {
    keyword.value = new_route.query.keyword as string //更新关键字
    current.value = 1 //重置分页
    get_datalist(activeTab.value)
    get_total(activeTab.value)
})
// 首页加载music
onMounted(async () => {
    get_datalist(activeTab.value)
    get_total(activeTab.value)
})
// 切换搜索
const handleClick = async (tab: string) => {
    current.value = 1 //重置分页
    get_datalist(tab)
    get_total(tab)
}
// 切换分页
const change_current = async (page: number) => {
    current.value = page
    get_datalist(activeTab.value)
}
/**
 * 根据tab的name值更新不同的数据列表
 */
const get_datalist = async (tab: string): Promise<void> => {
    if (keyword.value == '') return
    switch (tab) {
        case "music":
            limit.value = 50 //设置获取数量
            try { musics.value = await use_get_music_list(keyword.value, current.value, limit.value) } catch (error) { console.log(error); }
            break;
        case "singer":
            limit.value = 24 //设置获取数量
            try { singers.value = await use_get_singer_list(keyword.value, current.value, limit.value) } catch (error) { console.log(error); }
            break;
        case "playlist":
            limit.value = 24 //设置获取数量
            try { playlists.value = await use_get_playlist_list(keyword.value, current.value, limit.value) } catch (error) { console.log(error); }
            break;
        case "mv":
            limit.value = 18 //设置获取数量
            try { mvs.value = await use_get_mv_list(keyword.value, current.value, limit.value) } catch (error) { console.log(error); }
            break;
        case "album":
            limit.value = 24 //设置获取数量
            try { albums.value = await use_get_album_list(keyword.value, current.value, limit.value) } catch (error) { console.log(error); }
            break;
        case "user":
            limit.value = 50 //设置获取数量
            try { users.value = await use_get_user_list(keyword.value, current.value, limit.value) } catch (error) { console.log(error); }
            break;
    }
}
/**
 * 根据tab的name值更新不同的数据总数
 * @param tab tab
 */
const get_total = async (tab: string) => {
    if (keyword.value == '') return
    switch (tab) {
        case 'music':
            try { total.value = await use_get_music_total(keyword.value) } catch (error) { console.log(error); }
            break;
        case 'singer':
            try { total.value = await use_get_singer_total(keyword.value) } catch (error) { console.log(error); }
            break;
        case 'playlist':
            try { total.value = await use_get_playlist_total(keyword.value) } catch (error) { console.log(error); }
            break;
        case 'mv':
            try { total.value = await use_get_mv_total(keyword.value) } catch (error) { console.log(error); }
            break;
        case 'album':
            try { total.value = await use_get_album_total(keyword.value) } catch (error) { console.log(error); }
            break;
        case 'user':
            try { total.value = await use_get_user_total(keyword.value) } catch (error) { console.log(error); }
            break;
    }
}
</script>

<style scoped>
#Search_content {
    width: 100%;
}

.main,
.tab {
    width: 100%;
    display: flex;
    align-items: center;
    flex-direction: column;
}

</style>
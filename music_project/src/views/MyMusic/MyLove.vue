<template>
    <div class="bg">
        <div id="love_music" v-loading.lock="loading" element-loading-text="加载中...">
        <el-tabs tab-position="left" class="demo-tabs" v-model="activeName" @tab-change="handleClick">
            <el-tab-pane label="歌曲" name="music" class="flex-column-center">
                <el-empty description="没有数据" v-if="!musics || !musics?.length" />
                <template v-else>
                    <Music_list :datalist="musics" :current="current" :limit="limit" :router="router" />
                    <el-pagination background layout="prev, pager, next" :current-page="current" :page-size="limit"
                        :total="musicTotal" @current-change="change_current" />
                </template>
            </el-tab-pane>
            <el-tab-pane label="歌单" name="playlist">
                <el-empty description="没有数据" v-if="!playlists || !playlists?.length" />
                <template v-else>
                    <Song_sheet_list :playlists="playlists" :total="playlistTotal" :limit="playlist_limit"
                        :current="current" :change_current="change_current" />
                </template>
            </el-tab-pane>
            <el-tab-pane label="mv" name="mv">
                <el-empty description="没有数据" v-if="!mvs || !mvs?.length" />
                <template v-else>
                    <Mv_list :mvs="mvs" :total="mvTotal" :limit="mv_limit" :current="current"
                        :change_current="change_current" />
                </template>
            </el-tab-pane>
        </el-tabs>
    </div>
    </div>
</template>

<script setup lang="ts">
import { onMounted, ref, Ref, watch } from "vue";
import { use_get_user_music, use_get_user_playlist, use_get_user_music_total, use_get_user_mv, use_get_user_playlist_total, use_get_user_mv_total } from "../../ts/MyMusic/mylove.ts";
import { useStore } from 'vuex';
import { useRouter } from "vue-router";
import { music, mv, playlist } from '../../ts/request.ts'
import Music_list from "../../components/Music_list.vue";
import Song_sheet_list from "../../components/home/SongSheet/Song_sheet_list.vue";
import Mv_list from "../../components/home/Mv/Mv_list.vue";

const loading = ref(true)
const store = useStore()
const router = useRouter()

const activeName: Ref<string> = ref('music')

const user_id = Number(localStorage.getItem('user_id'))    //用户id
const musics: Ref<music[]> = ref([])  //音乐数据
const playlists: Ref<playlist[]> = ref([])  //歌单数据
const mvs: Ref<mv[]> = ref([])  //mv数据
const musicTotal: Ref<number> = ref(0)
const playlistTotal: Ref<number> = ref(0)
const mvTotal: Ref<number> = ref(0)

const current: Ref<number> = ref(1)
const limit: Ref<number> = ref(20)
const mv_limit: Ref<number> = ref(9)
const playlist_limit: Ref<number> = ref(12)

onMounted(async () => {
    console.log('mylove');
    
    await get_music_list()
    loading.value = false
})

watch(store.state, async () => {
    loading.value = true
    await get_music_list()
    loading.value = false
})

const handleClick = async (tab: string) => {
    current.value = 1
    activeName.value = tab
    await get_datalist(activeName.value)
}

const change_current = async (page: number) => {
    current.value = page
    await get_datalist(activeName.value)
}

async function get_music_list() {
    try {
        musics.value = await use_get_user_music(user_id, current.value, limit.value)
    } catch (err) { console.log(err); return }
    try {
        musicTotal.value = await use_get_user_music_total(user_id)
    } catch (err) { console.log(err) }
}

async function get_playlist_list() {
    if (!store.state.is_login) return
    try { playlists.value = await use_get_user_playlist(user_id, current.value, playlist_limit.value) }
    catch (err) { console.log(err) }
    try {
        playlistTotal.value = await use_get_user_playlist_total(user_id)
    } catch (err) { console.log(err) }
}

async function get_mv_list() {
    if (!store.state.is_login) return
    try { mvs.value = await use_get_user_mv(user_id, current.value, mv_limit.value) }
    catch (err) { console.log(err) }
    try {
        mvTotal.value = await use_get_user_mv_total(user_id)
    }
    catch (err) { console.log(err) }
}

const get_datalist = async (tab: string) => {
    loading.value = true
    switch (tab) {
        case 'music':
            await get_music_list()
            break;

        case 'playlist':
            await get_playlist_list()
            break;

        case 'mv':
            await get_mv_list()
            break;
    }
    loading.value = false
}
</script>

<style scoped>
#love_music {
    width: 70%;
    margin: 0 auto;
    box-shadow: 0 0 1px 1px lightgray;
    min-height: 700px;
    background-color: white;
}

.el-tab-pane {
    padding: 5px;
}

.flex-column-center {
    display: flex;
    flex-direction: column;
    align-items: center;
}
</style>
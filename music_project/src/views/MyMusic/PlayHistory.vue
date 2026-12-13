<template>
    <div class="bg">
        <div id="playlisthistory" v-loading.lock="loading" element-loading-text="加载中...">
        <el-tabs tab-position="left" class="demo-tabs" v-model="activeName" @tab-change="handleClick">
            <el-tab-pane label="歌曲" name="music" class="flex-column-center">
                <el-empty description="没有数据" v-if="!musics || !musics.length" />
                <template v-else>
                    <Music_list :datalist="musics" :current="current" :limit="limit" :router="router" />
                    <el-pagination background layout="prev, pager, next" :current-page="current" :page-size="limit"
                        :total="musicsTotal" @current-change="change_current" />
                </template>
            </el-tab-pane>

            <el-tab-pane label="mv" name="mv" class="flex-column-center">
                <el-empty description="没有数据" v-if="!mvs || !mvs.length" />
                <template v-else>
                    <Mv_list :mvs="mvs" :total="mvsTotal" :limit="mv_limit" :current="current"
                        :change_current="change_current" />
                </template>
            </el-tab-pane>
        </el-tabs>
    </div>
    </div>
</template>

<script setup lang="ts">
import { Ref, ref } from 'vue';
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import {
    use_get_user_music_history, use_get_user_mv_history, use_get_user_music_history_total,
    use_get_user_mv_history_total
} from '../../ts/MyMusic/playhistory'
import { music, mv } from '../../ts/request';
import Music_list from "../../components/Music_list.vue";
import Mv_list from "../../components/home/Mv/Mv_list.vue";
const user_id = Number(localStorage.getItem('user_id'))    //用户id
const router = useRouter()
const activeName: Ref<string> = ref('music')
const limit: Ref<number> = ref(20)
const mv_limit: Ref<number> = ref(9)
const current: Ref<number> = ref(1)
const musics: Ref<music[]> = ref([])
const mvs: Ref<mv[]> = ref([])
const musicsTotal: Ref<number> = ref(0)
const mvsTotal: Ref<number> = ref(0)
const loading = ref(true)
onMounted(async () => {
    try {
        musics.value = await use_get_user_music_history(user_id, current.value, limit.value)
    } catch (err) { console.log(err); return }
    try {
        musicsTotal.value = await use_get_user_music_history_total(user_id)
    } catch (err) { console.log(err); }
    loading.value = false
})
const handleClick = (tab: string) => {
    current.value = 1
    activeName.value = tab
    get_datalist(activeName.value)
}
const change_current = (page: number) => {
    current.value = page
    get_datalist(activeName.value)
}
const get_datalist = async (tab: string) => {
    loading.value = true
    switch (tab) {
        case 'music':
            try {
                musics.value = await use_get_user_music_history(user_id, current.value, limit.value)
            } catch (err) { console.log(err); }
            try {
                musicsTotal.value = await use_get_user_music_history_total(user_id)
            } catch (err) { console.log(err); }
            break;
        case 'mv':
            try {
                mvs.value = await use_get_user_mv_history(user_id, current.value, mv_limit.value)
            } catch (err) { console.log(err); }
            try {
                mvsTotal.value = await use_get_user_mv_history_total(user_id)
            } catch (err) { console.log(err); }
            break;
    }
    loading.value = false
}
</script>

<style scoped>
#playlisthistory {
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
<template>
    <div class="bg">
        <div id="song_sheet_detail">
            <i class="iconfont icon-fanhui active_color margin-left-2" @click="use_go_back"></i>
            <el-row style="display: flex;">
                <el-col :span="6">
                    <el-image style="width: 15vw; height: 15vw" :src="info?.cover_url" fit="fill">
                        <template #error>
                            <div class="image-slot">
                                <el-icon>
                                    <Picture />
                                </el-icon>
                            </div>
                        </template>
                    </el-image>
                </el-col>
                <el-col :span="18" class="playlist_info">
                    <el-row>
                        <span style="font-size:25px;">{{ info?.playlist_name }}</span>
                    </el-row>
                    <el-row>
                        创作者：{{ info?.user_id }}
                    </el-row>
                    <el-row>
                        发行时间：{{ from_date(info?.create_time as number) }}
                    </el-row>
                    <el-row>
                        播放量：{{ info?.like_count }}
                    </el-row>
                    <el-row>
                        收藏量：{{ info?.collect_count }}
                    </el-row>
                    <el-row>
                        <span> 简介：{{ info?.desc }}</span>
                    </el-row>
                    <el-row>
                        <button @click="use_add_music_list(musics)">
                            <el-icon>
                                <VideoPlay />
                            </el-icon>
                            <span>播放全部歌曲</span>
                        </button>
                        <button @click="set_collect">
                            <template v-if="is_collect">
                                    <el-icon color="#F44336" size="20">
                                        <StarFilled />
                                    </el-icon>
                                    <span>取消收藏</span>
                                </template>
                                <template v-else>
                                    <el-icon>
                                        <Star />
                                    </el-icon>
                                    <span>收藏</span>
                                </template>
                            
                        </button>
                    </el-row>
                </el-col>
            </el-row>

            <el-row>
                <el-col :span="24">
                    <el-empty description="没有数据" v-if="!musics.length" />
                    <music_list :datalist="musics" :current="current" :limit='limit' :router="router" v-else />
                </el-col>
            </el-row>
        </div>
    </div>
</template>

<script setup lang="ts">
import { onMounted, ref, Ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router'
import { use_go_back } from "../../ts/router_back.ts";
import { get_playlist_detail, get_playlist_detail_music, playlist_detail } from '../../ts/Song_sheet/get_datalist'
import { music } from "../../ts/request";
import music_list from "../../components/Music_list.vue";
import { from_date } from "../../ts/time.ts";
import { use_add_music_list } from "../../ts/aplayer.ts";
import { use_collect, use_get_is_collect, use_not_collect } from "../../ts/Song_sheet/playlist_detail.ts";
import { useStore } from "vuex";
const store = useStore()
const router = useRouter()
const limit: Ref<number> = ref(20)
const current: Ref<number> = ref(1)
const user_id = Number(localStorage.getItem('user_id'))    //用户id

// 歌单详细信息
const info: Ref<playlist_detail | null> = ref(null)
// 歌单的歌曲信息
const musics: Ref<music[]> = ref([])
const is_collect = ref(false)
let route = useRoute()
let id = Number(route.query.playlist_id)

// 获取歌单详情信息于歌曲信息
onMounted(async () => {
    get_is_collect()
    info.value = await get_playlist_detail(id)
    musics.value = await get_playlist_detail_music(id, current.value, limit.value)
})


// 获取该mv是否被收藏
const get_is_collect = async () => {
    if (!store.state.is_login) return
    try {
        is_collect.value = await use_get_is_collect(user_id, id)
    } catch (error) {
        console.log(error);
    }
}

watch(store.state, () => {
    get_is_collect()
})
watch(route, async (newRoute) => {
    id = Number(newRoute.query.playlist_id)
    get_is_collect()
    info.value = await get_playlist_detail(id)
    musics.value = await get_playlist_detail_music(id, current.value, limit.value)
})

// 设置收藏
const set_collect = async () => {
    if (!store.state.is_login) return
    if (is_collect.value) {
        // 取消收藏
        const res = await use_not_collect(user_id, id)
        if (res.code == 200)
            get_is_collect()
    } else {
        // 添加收藏
        const res = await use_collect(user_id, id)
        if (res.code == 200)
            get_is_collect()
    }
}

</script>



<style scoped>
#song_sheet_detail {
    width: 70%;
    margin: 0 auto;
    box-shadow: 0 0 1px 1px lightgray;
    padding: 10px;
    background-color: white;
}

.playlist_info,
.el-col .el-row {
    margin-bottom: 10px;
}

button {
    background: transparent;
    position: relative;
    padding: 5px 15px;
    display: flex;
    align-items: center;
    font-size: 17px;
    font-weight: 600;
    text-decoration: none;
    cursor: pointer;
    border: 1px solid rgb(40, 144, 241);
    border-radius: 5px;
    outline: none;
    overflow: hidden;
    color: rgb(40, 144, 241);
    transition: color 0.3s 0.1s ease-out;
    text-align: center;
    margin-right: 10px;
}

button span {
    margin: 0 2px;
}

button::before {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    margin: auto;
    content: '';
    border-radius: 50%;
    display: block;
    width: 19em;
    height: 19em;
    left: -5em;
    text-align: center;
    transition: box-shadow 0.5s ease-out;
    z-index: -1;
}

button:hover {
    color: #86bbf0;
    border: 1px solid rgb(40, 144, 241);
}

button:hover::before {
    box-shadow: inset 0 0 0 10em rgb(40, 144, 241);
}
</style>
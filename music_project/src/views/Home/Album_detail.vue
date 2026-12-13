<template>
    <div class="bg">
        <div id="Album_detail">
            <i class="iconfont icon-fanhui active_color margin-left-2" @click="use_go_back"></i>
            <el-row>
                <el-col :span="6">
                    <el-image :src="album_info?.cover_url" fit="fill" class="max_width min_width">
                        <template #error>
                            <div class="image-slot">
                                <img src="/images/cd.jpg" width="100%" class="max_width min_width"  />
                            </div>
                        </template>
                    </el-image>
                </el-col>
                <el-col :span="18">
                    <div class="flex-y-between h-100">
                        <ul class="title">
                            <li class="album_name margin-5">{{ album_info?.album_name }}</li>
                            <li class="singer_name margin-5">歌手：<span class="hover-underline"
                                    @click="use_to_artist_detail(album_info.singer_id, router)">{{
                                        album_info?.singer_name
                                    }}</span></li>
                            <li class="date margin-5">发布日期：<span>{{ from_date(album_info?.date) }}</span></li>
                        </ul>
                        <ul>
                            <li class="margin-5">
                                <button @click="use_add_music_list(musics)">
                                    <el-icon>
                                        <VideoPlay />
                                    </el-icon>
                                    <span>播放全部歌曲</span>
                                </button>
                            </li>
                        </ul>
                    </div>
                </el-col>
            </el-row>
            <Music_list :datalist="musics" :current="current" :limit="limit" />
        </div>
    </div>
</template>

<script setup lang="ts">
import { onMounted, ref, Ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { use_get_album_info, use_get_album_music } from "../../ts/album_detail";
import Music_list from "../../components/Music_list.vue";
import { use_to_artist_detail } from "../../ts/Artist/artist_detail";
import { from_date } from "../../ts/time";
import { use_add_music_list } from "../../ts/aplayer";
import { use_go_back } from "../../ts/router_back.ts";

const route = useRoute()
const router = useRouter()
const album_info: Ref<any | null> = ref(null)
const album_id = ref(Number(route.query.album_id))
const musics: Ref<any[]> = ref([])
const current = ref(1)
const limit = ref(20)
onMounted(async () => {
    try {
        album_info.value = await use_get_album_info(album_id.value)
    } catch (error) { console.log(error); }
    try {
        musics.value = await use_get_album_music(album_id.value, current.value, limit.value)
    } catch (error) { console.log(error); }
})
</script>

<style scoped>
#Album_detail {
    width: 70%;
    margin: auto;
    box-shadow: 0 0 1px 1px lightgray;
    padding: 10px;
    background-color: white;
    min-height: 700px;
}

ul {
    list-style-type: none;
}

.album_name {
    font-size: x-large;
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
.max_width{
    max-width: 300px;
}
.min_width{
    min-width: 50px;
}
</style>
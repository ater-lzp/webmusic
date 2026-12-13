<!--
 * @Author: zyl
 * @Date: 2024-06-08 23:41:55
 * @LastEditors: zyllin 1210928465@qq.com
 * @LastEditTime: 2024-06-27 17:25:05
 * @FilePath: \final-project_2024\2024上半学期期末项目\项目源码\music_project\src\views\Home\Mv_detail.vue
-->
<template>
    <div class="bg">
        <div id="mv_playere">
            <div id="playbox">
                <i class="iconfont icon-fanhui active_color margin-left-2" @click="use_go_back"></i>
                <div id="player" class="margin-top-8">
                    <video :src="mv_url" width="100%" controls @play="add_mv_playhistory"></video>
                </div>
                <div id="mvInfo">
                    <p><span>{{ mv_info?.mv_name }}</span>- <span
                            v-for=" ({ singer_id, singer_name }) in mv_info?.singers" :key="singer_id"
                            @click="use_to_artist_detail(singer_id, router)" class="hover-underline">{{
                                singer_name }}</span>
                    </p>
                    <p>
                        播放量：{{ mv_info?.play_count }} 次 &emsp;
                        点击量：{{ mv_info?.click_count }} 次&emsp;
                        发布时间：{{ from_date((mv_info as mv)?.public_time) }}
                    </p>
                    <ul>
                        <li>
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
                        </li>
                        <li>

                            <el-popconfirm confirm-button-text="是" cancel-button-text="否" icon-color="#626AEF"
                                width="200" title="下载将消耗网站的流量，是否继续?" @confirm="handleYes">
                                <template #reference>
                                    <button>
                                        <el-icon>
                                            <Download />
                                        </el-icon>
                                        <span>下载</span>
                                    </button>
                                </template>
                            </el-popconfirm>

                        </li>
                    </ul>
                </div>
            </div>
            <div class="comment">
                <Comments :id="mv_id" type="mv" />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { onMounted, Ref, ref, watch } from 'vue';
import { useRoute } from 'vue-router'
import { use_get_mv, use_collect, use_get_is_collect, use_not_collect, use_add_mv_playhistory } from "../../ts/Mv/mv_detail.ts";
import { get_mv_url } from '../../ts/Mv/get_datalist.ts'
import { from_date } from "../../ts/time.ts";
import Comments from "../../components/Comments.vue";
import type { mv } from '../../ts/request.ts';
import { use_to_artist_detail } from "../../ts/Artist/artist_detail.ts";
import { useStore } from "vuex";
import { useRouter } from "vue-router";
import { use_go_back } from "../../ts/router_back.ts";
import { use_stop } from "../../ts/aplayer.ts";
import { ElNotification } from "element-plus";
import { use_download } from "../../ts/download.ts";
const store = useStore()
const router = useRouter()
const is_collect = ref(false)
const route = useRoute()
const mv_info: Ref<null | mv> = ref(null)
const mv_url: Ref<string> = ref('')
const mv_id = Number(route.query.mv_id)
const user_id = Number(localStorage.getItem('user_id'))    //用户id

onMounted(async () => {
    get_is_collect()
    mv_info.value = await use_get_mv(mv_id)
    mv_url.value = await get_mv_url(mv_info.value?.mv_id)
})

watch(route, async (newRoute) => {

    get_is_collect()
    mv_info.value = await use_get_mv(Number(newRoute.query.mv_id) as number)
    mv_url.value = await get_mv_url(mv_info.value?.mv_id)
})
watch(store.state, async () => {
    get_is_collect()
})

const handleYes = () => {
    download(mv_url.value)
}
// 下载
const download = async (url: string) => {
    try {
        ElNotification({  message: "开始下载", type: 'success', duration: 500 })
        const message = await use_download(url)
        ElNotification({  message, type: 'success', duration: 1000 })
    } catch (error) { ElNotification({ title: 'Warning', message: error as string, type: 'warning', duration: 1000 }) }
}

// 获取该mv是否被收藏
const get_is_collect = async () => {
    if (!store.state.is_login) return
    try {
        is_collect.value = await use_get_is_collect(user_id, mv_id)
    } catch (error) {
        console.log(error);
    }
}

// 设置收藏
const set_collect = async () => {
    if (!store.state.is_login) return
    if (is_collect.value) {
        // 取消收藏
        const res = await use_not_collect(user_id, mv_id)
        if (res.code == 200)
            get_is_collect()
    } else {
        // 添加收藏
        const res = await use_collect(user_id, mv_id)
        if (res.code == 200)
            get_is_collect()
    }
}

const add_mv_playhistory = async () => {
    use_stop()
    if (!store.state.is_login) return
    try {
        const res = await use_add_mv_playhistory(user_id, mv_id)
        console.log(res.message);
    } catch (error) { console.log(error); }
}

</script>



<style scoped>
#mv_playere {
    width: 70%;
    margin: 0 auto;
    box-shadow: 0 0 1px 1px lightgray;
    padding: 10px;
    background-color: white;
}

#playbox {
    width: 100%;

}


#mvInfo p:nth-child(1) {
    font-size: 25px;
}

#mvInfo p:nth-child(2) {
    font-size: 15px;
    color: gray;
}

#mvInfo ul {
    list-style-type: none;
    padding: 0;
    display: flex;
}

#mvInfo ul>li {
    margin-right: 10px;
}

.comment {
    padding-top: 20px;
    width: 100%;
    margin: 0 auto;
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
<template>
    <div class="bg">
        <div id="artist_detail">
            <i class="iconfont icon-fanhui active_color margin-left-2" @click="use_go_back"></i>
            <el-row class="artist_singerInfo">
                <el-col :span="6" style="margin-top: 10px;">
                    <el-avatar :src="singerInfo?.avatar_url">
                        <img src="/images/singer.png" class="bg">
                    </el-avatar>
                </el-col>
                <el-col :span="18" class="playlist_singerinfo">
                    <el-row class="row_name">
                        <span>{{ singerInfo?.singer_name }}</span>
                    </el-row>
                    <el-row class="row_count">
                        <span>单曲：{{ musicTotal }} &emsp;专辑：{{ albumTotal }} &emsp;mv：{{ mvTotal }}</span>
                    </el-row>
                    <el-row class="row_desc">
                        简介： {{ use_name_limit(singerInfo?.desc as string, 30) }} &emsp; <span @click="showSingerInfo">
                            <span class="flex-align-center show"> 全部<el-icon>
                                    <ArrowRight />
                                </el-icon> </span> </span>
                    </el-row>
                    <el-row class="row_desc">
                        <ul class="ctrl">
                            <li>
                                <button @click="use_add_music_list(musicslist)">
                                    <el-icon>
                                        <VideoPlay />
                                    </el-icon>
                                    <span>播放全部单曲</span>
                                </button>
                            </li>

                            <li>
                                <button @click="set_collect">

                                    <template v-if="is_collect">
                                        <el-icon color="#F44336" size="20">
                                            <StarFilled />
                                        </el-icon>
                                        <span>取消关注</span>
                                    </template>
                                    <template v-else>
                                        <el-icon>
                                            <Star />
                                        </el-icon>
                                        <span>关注</span>
                                    </template>
                                </button>
                            </li>

                        </ul>
                    </el-row>
                </el-col>
            </el-row>

            <el-row>
                <el-tabs v-model="activeName" class="demo-tabs" @tab-change="handleClick">
                    <el-tab-pane label="单曲" name="music" class="flex-column-center">
                        <el-empty description="没有数据" v-if="!musicslist.length" />
                        <template v-else>
                            <Music_list :datalist="musicslist" :current="current" :limit="limit" :router="router" />
                            <el-pagination background layout="prev, pager, next" :current="current" :limit="limit"
                                :total="musicTotal" @current-change="change_current" />
                        </template>
                    </el-tab-pane>
                    <el-tab-pane label="专辑" name="album">
                        <el-empty description="没有数据" v-if="!albumlist.length" />
                        <Album_list :albums="albumlist" :total="total" :limit="limit" :current="current"
                            :change_current="change_current" v-else />
                    </el-tab-pane>
                    <el-tab-pane label="mv" name="mv">
                        <el-empty description="没有数据" v-if="!mvlist.length" />
                        <Mv_list :mvs="mvlist" :current="current" :limit="limit" :total="mvTotal"
                            @change_current="change_current" v-else>
                        </Mv_list>
                    </el-tab-pane>
                    <el-tab-pane label="简介" name="intro">
                        <el-empty description="没有数据" v-if="!singerInfo?.desc" />
                        <span class="desc" v-else>{{ singerInfo?.desc }}</span>
                    </el-tab-pane>
                </el-tabs>
            </el-row>
        </div>
    </div>
</template>

<script setup lang="ts">
import { onMounted, Ref, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useStore } from 'vuex'
import {
    use_get_singerinfo, use_get_artist_detail_album, use_get_artist_detail_mv, use_get_artist_detail_music, singer_detail, use_get_artist_detail_music_total, use_get_artist_detail_mv_total, use_get_artist_detail_album_total, use_get_is_collect, use_collect, use_not_collect
} from '../../ts/Artist/artist_detail'
import { album, music, mv } from "../../ts/request";
import { use_name_limit } from '../../ts/name_limit'
import Music_list from '../../components/Music_list.vue'
import Mv_list from '../../components/home/Mv/Mv_list.vue'
import Album_list from '../../components/home/Album_list.vue'
import { use_add_music_list } from "../../ts/aplayer";
import { use_go_back } from "../../ts/router_back.ts";

let route = useRoute()
let router = useRouter()
let store = useStore()
let is_collect = ref(false)
const user_id = Number(localStorage.getItem('user_id'))    //用户id

let activeName: Ref<string> = ref('music') //活动的tab
let singerId: Ref<number> = ref(0)  //歌手id
let singerInfo: Ref<singer_detail | null> = ref(null) //歌手详细信息
let musicslist: Ref<music[]> = ref([])  //音乐信息
let mvlist: Ref<mv[]> = ref([])  //mv信息
let albumlist: Ref<album[]> = ref([])  //album信息
let musicTotal: Ref<number> = ref(0) //音乐总数
let mvTotal: Ref<number> = ref(0) //mv总数
let albumTotal: Ref<number> = ref(0) //专辑总数
let limit: Ref<number> = ref(20)
let current: Ref<number> = ref(1)
let total: Ref<number> = ref(0) //每个tab的总数

// 首次加载获取歌手id和歌手详细信息
onMounted(async () => {
    singerId.value = Number(route.query.singer_id)
    try { singerInfo.value = await use_get_singerinfo(singerId.value) } catch (err) { console.log(err); }
    //音乐总数
    try { musicTotal.value = await use_get_artist_detail_music_total(singerId.value) } catch (err) { console.log(err); }
    //mv 总数
    try { mvTotal.value = await use_get_artist_detail_mv_total(singerId.value) } catch (err) { console.log(err); }
    //专辑总数
    try { albumTotal.value = await use_get_artist_detail_album_total(singerId.value) } catch (err) { console.log(err); }

    get_datalist('music')
    get_is_collect()

})

// 切换tab时，将当前页换为1，获取当前页面的tab
const handleClick = async (activename: string) => {
    current.value = 1
    activeName.value = activename

    get_datalist(activeName.value)
}
//分页，
const change_current = async (page: number) => {
    current.value = page
    get_datalist(activeName.value)
}
//获取数据
const get_datalist = async (tab: string): Promise<void> => {
    switch (tab) {
        case 'music':
            try { musicslist.value = await use_get_artist_detail_music(singerId.value, current.value, limit.value) } catch (err) { console.log(err); }
            try { total.value = await use_get_artist_detail_music_total(singerId.value) } catch (err) { console.log(err); }

            break;
        case 'mv':
            try { mvlist.value = await use_get_artist_detail_mv(singerId.value, current.value, limit.value) } catch (err) { console.log(err); }
            try { total.value = await use_get_artist_detail_mv_total(singerId.value) } catch (err) { console.log(err); }
            break;
        case 'album':
            try { albumlist.value = await use_get_artist_detail_album(singerId.value, current.value, limit.value) } catch (err) { console.log(err); }
            try { total.value = await use_get_artist_detail_album_total(singerId.value) } catch (err) { console.log(err); }
            break;
    }
}

const showSingerInfo = () => {
    activeName.value = 'intro'
}
// 判断歌手是否被关注
const get_is_collect = async () => {
    if (!store.state.is_login) return
    try {
        is_collect.value = await use_get_is_collect(user_id, singerId.value)
    } catch (err) {
        console.log(err);
    }
}
//监听store.state
watch(store.state, async () => {
    get_is_collect()
})
watch(route, async (newRoute) => {
    singerId.value = Number(newRoute.query.singer_id)
    try { singerInfo.value = await use_get_singerinfo(singerId.value) } catch (err) { console.log(err); }
    //音乐总数
    try { musicTotal.value = await use_get_artist_detail_music_total(singerId.value) } catch (err) { console.log(err); }
    //mv 总数
    try { mvTotal.value = await use_get_artist_detail_mv_total(singerId.value) } catch (err) { console.log(err); }
    //专辑总数
    try { albumTotal.value = await use_get_artist_detail_album_total(singerId.value) } catch (err) { console.log(err); }
    get_datalist('music')
    get_is_collect()
})

// 歌手操作
const set_collect = async () => {
    if (!store.state.is_login) return
    if (is_collect.value) {
        //取消关注
        const res = await use_not_collect(user_id, singerId.value)
        if (res.code == 200) {
            get_is_collect()
        }
    } else {
        //关注
        const res = await use_collect(user_id, singerId.value)
        if (res.code == 200) {
            get_is_collect()
        }
    }
}
</script>

<style scoped>
#artist_detail {
    margin: 0 auto;
    width: 70%;
    box-shadow: 0 0 1px 1px lightgray;
    padding: 10px;
    background-color: white;
}

.artist_singerInfo {
    width: 100%;
    display: flex;
    /* border-bottom: 1px solid gray; */
    margin-bottom: 5px;
    height: 18vw;
}

.flex-align-center {
    display: flex;
    align-items: center
}

.row_name {
    font-size: 30px;
    margin-top: 20px;
}

.row_count {
    color: #464646;
    padding: 10px 0;
    font-size: 18px;
}

.row_desc {
    color: #464646;
    padding: 10px 0;
}

.flex-column-center {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.show {
    color: #2196F3;
}

.show:hover {
    text-decoration: underline;
}

.el-avatar {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    border-radius: 50%;
    width: 15vw;
    height: 15vw;
}

.el-tabs {
    /* padding: 5px; */
    width: 100%;
}


#Music_detail .desc>ul {
    width: 40%;
}

.ctrl {
    display: flex;
    padding: 0;
}

.ctrl>li {
    margin: 0 5px
}

ul {
    list-style-type: none;
}

.desc {
    line-height: 25px;
}

/* ui库 */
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
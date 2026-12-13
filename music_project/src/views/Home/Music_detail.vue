<template>

    <div id="Music_detail">
        <div>
            <i class="iconfont icon-fanhui active_color margin-left-6" @click="use_go_back"></i>
            <el-dialog v-model="dialogVisible" title="加入歌单" width="500" :before-close="handleClose">
                <el-form label-position="top" label-width="auto" style="max-width: 600px">
                    <el-form-item label="歌单">
                        <el-select v-model="playlist_id" placeholder="请选择要加入的歌单">
                            <el-option v-for="item in options" :key="item.value" :label="item.label"
                                :value="item.value" />
                        </el-select>
                    </el-form-item>
                </el-form>
                <template #footer>
                    <div class="dialog-footer">
                        <el-button @click="dialogVisible = false">取消</el-button>
                        <el-button type="primary" @click="add_to_playlist">
                            确认添加
                        </el-button>
                    </div>
                </template>
            </el-dialog>

            <div class="desc">
                <el-image :src="musicInfo?.img_url" ref="image">
                    <template #error>
                        <div class="image-slot">
                            <img src="/images/cd.jpg" alt="悦音阁">
                        </div>
                    </template>
                </el-image>
                <ul>
                    <li>
                        <h2>{{ musicInfo?.music_name }}</h2>
                    </li>
                    <li>歌手：<span v-for=" ({ singer_id, singer_name }, i) in musicInfo?.singers" :key="i"
                            class="hover-underline margin-right-8 " @click="use_to_artist_detail(singer_id, router)">{{
                                singer_name
                            }}</span> </li>
                    <li>专辑：<span class="hover-underline"
                            @click="use_to_album_detail(musicInfo?.album_id as number, router)">{{
                                musicInfo?.album_name }}</span></li>
                    <li>播放量：{{ musicInfo?.play_count }} 次</li>
                    <li>点击量：{{ musicInfo?.click_count }} 次</li>
                    <li>
                        <ul class="ctrl">
                            <li>
                                <button @click="!is_play ? use_add_music(musicInfo as music) : use_paused()">
                                    <template v-if="is_play">
                                        <el-icon>
                                            <VideoPause />
                                        </el-icon>
                                        <span>暂停</span>
                                    </template>
                                    <template v-else>

                                        <el-icon>
                                            <VideoPlay />
                                        </el-icon>
                                        <span>播放</span>
                                    </template>
                                </button>
                            </li>
                            <li>
                                <button @click="use_add_to_list([Audio as audio])">
                                    <el-icon>
                                        <CirclePlusFilled />
                                    </el-icon>
                                    <span>加入播放列表</span>
                                </button>
                            </li>
                            <li>
                                <button @click="open">
                                    <el-icon>
                                        <FolderAdd />
                                    </el-icon>
                                    <span>加入歌单</span>
                                </button>
                            </li>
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
                    </li>
                    <li>
                        <div class="lyric">
                            <ul>
                                <template v-for="(item, i) in cp_lyric" :key="i">
                                    <li v-if="show || (i < 13)">{{ item }}</li>
                                </template>
                                <li @click="show = !show" class="blue_font show" v-if="cp_lyric.length >= 13">
                                    <span v-if="!show">展开<el-icon>
                                            <ArrowDownBold />
                                        </el-icon></span>
                                    <span v-else>收起<el-icon>
                                            <ArrowUpBold />
                                        </el-icon></span>
                                </li>
                            </ul>
                        </div>
                    </li>
                </ul>
            </div>
            <div class="comment">
                <Comments :id="id" type="music" />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from "vue-router";
import { onMounted, Ref, ref, computed, watch, onBeforeUnmount } from "vue";
import { music, singer } from "../../ts/request";
import { use_music_lyric, use_music_url } from "../../ts/Intro/get_datalist";
import type { playlist } from "../../ts/request";
import { use_format_singer, use_add_music, use_add_to_list, audio } from "../../ts/aplayer";
import { use_get_lyric, use_get_music, use_get_is_collect, use_collect, use_not_collect, use_rotate, use_pause } from "../../ts/music_detail";
import Comments from "../../components/Comments.vue";
import { use_to_artist_detail } from "../../ts/Artist/artist_detail";
import { use_get_user_user_playlist } from "../../ts/MyMusic/createplaylist";
import { useStore } from "vuex";
import { use_add_to_playlist } from "../../ts/MyMusic/createplaylist";
import { ElNotification } from 'element-plus'
import { use_to_album_detail } from "../../ts/album_detail";
import { use_go_back } from "../../ts/router_back";
import { use_music_id, use_isPaused, use_paused } from "../../ts/aplayer";
import { use_download } from "../../ts/download";
const route = useRoute()
const router = useRouter()
const store = useStore()
const musicInfo: Ref<music | null> = ref(null)
const music_url: Ref<string> = ref('')
const music_lyric: Ref<string> = ref('')
const lyric: Ref<string> = ref('')
const show: Ref<boolean> = ref(false)
const id: Ref<number> = ref(Number(route.query.music_id)) //音乐的id
const Audio: Ref<audio | null> = ref(null)
const is_collect = ref(false)
const playlists: Ref<playlist[]> = ref([])
const user_id = Number(localStorage.getItem('user_id'))    //用户id
const image: Ref<null | any> = ref(null)
onMounted(async () => {
    // 若是播放，则旋转
    if (is_play.value)
        use_rotate(image.value.$el)
    get_is_collect()
    musicInfo.value = await use_get_music(id.value)
    const { music_id, music_name, img_url, singers } = musicInfo.value
    music_lyric.value = await use_music_lyric(music_id)
    music_url.value = await use_music_url(music_id)
    const singerStr = use_format_singer(singers as singer[])
    Audio.value = { url: music_url.value, name: music_name, lrc: music_lyric.value, cover: img_url, artist: singerStr, id: music_id }
    lyric.value = await use_get_lyric(music_lyric.value)
})
watch(route, async (newRoute) => {
    id.value = Number(newRoute.query.music_id)
    musicInfo.value = await use_get_music(id.value)
    const { music_id, music_name, img_url, singers } = musicInfo.value
    music_lyric.value = await use_music_lyric(music_id)
    music_url.value = await use_music_url(music_id)
    const singerStr = use_format_singer(singers as singer[])
    Audio.value = { url: music_url.value, name: music_name, lrc: music_lyric.value, cover: img_url, artist: singerStr, id: music_id }
    lyric.value = await use_get_lyric(music_lyric.value)
})

const handleYes = () => {
    download(music_url.value)
}
// 下载
const download = async (url: string) => {
    try {
        ElNotification({  message: "开始下载", type: 'success', duration: 500 })
        const message = await use_download(url)
        ElNotification({  message, type: 'success', duration: 1000 })
    } catch (error) { ElNotification({ title: 'Warning', message: error as string, type: 'warning', duration: 1000 }) }
}
watch(store.state, () => {
    get_is_collect()
})
onBeforeUnmount(() => {
    // 清除定时器
    use_pause()
})
const cp_lyric = computed(() => {
    const RegExp = /\[[0-9\-\.:]*\](\d*\D*)/
    const lrcArr: string[] = []
    lyric.value.split('\n').forEach(str => {
        const RegStr = RegExp.exec(str)
        if (RegStr) lrcArr.push(RegStr[1])
    })
    return lrcArr.length ? lrcArr : ['暂无歌词']
})

// 获取该歌曲是否被收藏
const get_is_collect = async () => {
    if (!store.state.is_login) return
    try {
        is_collect.value = await use_get_is_collect(user_id, id.value)
    } catch (error) {
        ElNotification({ title: 'Warning', message: error as string, type: 'warning', duration: 1000 })
    }
}
// 设置收藏
const set_collect = async () => {
    if (!verify())
        return
    if (is_collect.value) {
        // 取消收藏
        const res = await use_not_collect(user_id, id.value)
        if (res.code == 200)
            get_is_collect()
    } else {
        // 添加收藏
        const res = await use_collect(user_id, id.value)
        if (res.code == 200)
            get_is_collect()
    }
}
const verify = (): boolean => {
    if (!store.state.is_login) {
        const to_login = confirm('您暂未登录，是否前往登录页？')
        if (to_login) router.push('/login')
        return false
    }
    return true
}

const open = () => {
    if (!verify())
        return
    dialogVisible.value = true
    get_playlist()
}

const get_playlist = async () => {
    if (!store.state.is_login)
        return
    try {
        playlists.value = await use_get_user_user_playlist(user_id, 1, 100)
    } catch (error) { console.log(error); }
}

const add_to_playlist = async () => {
    try {
        const res = await use_add_to_playlist(id.value, user_id, playlist_id.value as number)
        if (res.code == 200) {
            ElNotification({  message: res.message, type: 'success', duration: 1000 })
            dialogVisible.value = false
        }
    } catch (error) { ElNotification({ title: 'Warning', message: error as string, type: 'warning', duration: 1000 }) }
}

// element
const playlist_id: Ref<number | null> = ref(null)
const options = computed(() => {
    const arr: any[] = []
    playlists.value.forEach(({ playlist_id, playlist_name }) => {
        arr.push({ label: playlist_name, value: playlist_id })
    })
    return arr
})
import { ElMessageBox } from 'element-plus'

const dialogVisible = ref(false)

const handleClose = (done: () => void) => {
    ElMessageBox.confirm('Are you sure to close this dialog?')
        .then(() => {
            done()
        })
        .catch(() => {
            // catch error
        })
}

const is_play = computed(() => {
    return !!(use_music_id.value && (!use_isPaused.value) && (use_music_id.value == id.value))
})

watch(is_play, (newValue) => {
    if (newValue) {
        use_rotate(image.value.$el)
    } else use_pause()
})

</script>

<style scoped>
#Music_detail {
    display: flex;
    justify-content: center;
    background-color: #F5F5F5;
}

#Music_detail>div {
    width: 70%;
    box-shadow: 0 0 1px 1px lightgray;
    padding: 10px;
    background-color: white;
}

#Music_detail .desc {
    width: 100%;
    display: flex;
}

#Music_detail .desc>.el-image {
    margin: 16px 0;
    width: 200px;
    height: 200px;
    border-radius: 50%;
    border: dotted 2px gray;
}

#Music_detail .desc>ul>li {
    margin: 5px 0;
}

.ctrl {
    display: flex;
    padding: 0;
}

.ctrl>li {
    margin-right: 5px
}

ul {
    list-style-type: none;
}

.comment {
    width: 100%;
}

.image-slot,
.image-slot>img {
    width: 200px;
    height: 200px;
}

.lyric>ul {
    padding: 0;
    font-size: 14px;
    color: #303133;
}

.lyric>ul>li {
    margin: 1px 0;
}

.show:hover {
    text-decoration: underline;
}

/* ui库 */
.desc button {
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

.desc button span {
    margin: 0 2px;
}

.desc button::before {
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

.desc button:hover {
    color: #86bbf0;
    border: 1px solid rgb(40, 144, 241);
}

.desc button:hover::before {
    box-shadow: inset 0 0 0 10em rgb(40, 144, 241);
}
</style>
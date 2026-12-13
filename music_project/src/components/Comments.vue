<template>
    <div id="Comments">
        <span class="title">评论</span> &emsp;
        <span class="total">共计：{{ total }}条</span>
        <hr>
        <ul>
            <li class="user_comment">
                <!-- 用户头像 -->
                <el-image class="avatar bg" :src="store.state.user_info?.avatar_url">
                    <template #error>
                        <div class="image-slot">
                            <el-icon>
                                <User />
                            </el-icon>
                        </div>
                    </template>
                </el-image>
                <el-input class="content" v-model="input_comment" :autosize="{ minRows: 2, maxRows: 4 }" type="textarea"
                    placeholder="请输入评论内容" @click="isLogin" ref="input" />
                <button @click="publish_comment">
                    <span>评论</span>
                </button>
            </li>
            <el-empty description="暂无评论，快来抢沙发吧！" v-if="!comments.length" />
            <li class="comment_list"
                v-for=" ({ comment_id, comment_time, content, user_name, user_id, like_count, avatar_url, is_liked }) in comments"
                :key="comment_id">
                <!-- 评论头像 -->
                <el-image class="avatar bg" :src="avatar_url">
                    <template #error>
                        <div class="image-slot">
                            <el-icon>
                                <User />
                            </el-icon>
                        </div>
                    </template>
                </el-image>
                <div class="content">
                    <span><span>{{ user_name }}</span>：{{ content }}</span>
                    <div>
                        <span style="color:gray,;font-size:13px; margin-top:5px">{{ from_date(comment_time) }}</span>
                        <div>
                            <i class=" iconfont icon-dianzan_kuai icon active_color"
                                :style="{ color: is_liked ? '#F44336' : 'gray' }"
                                @click="set_like(comment_id, current_user_id, like_count, is_liked)"></i>
                            {{ like_count }}
                            <el-popover placement="right" trigger="click">
                                <template #reference>
                                    <el-icon class="option active_color">
                                        <MoreFilled />
                                    </el-icon>
                                </template>
                                <span style="padding: 0 48px;" v-if="current_user_id == user_id"
                                    @click="rm_comment(comment_id, current_user_id)" class="active_color">删除</span>
                            </el-popover>
                        </div>
                    </div>
                </div>
            </li>
        </ul>
    </div>
</template>

<script setup lang="ts">
import { Ref, ref, onMounted, defineProps, watch } from "vue";
import { use_get_comments, use_publish_music_comment, use_publish_mv_comment, use_to_set_like, use_rm_comment, use_get_comments_total } from "../ts/comments";
import { comment } from "../ts/request";
import { from_date } from "../ts/time";
import { useStore } from "vuex";
import { useRouter } from "vue-router";
import { ElNotification } from 'element-plus'
const store = useStore()
const router = useRouter()
const props = defineProps({
    id: {
        type: Number
    },
    type: {
        type: String
    }
})
const newId = ref(Number(props.id))
const current = ref(1)
const limit = ref(50)
const input_comment = ref('')
const comments: Ref<comment[]> = ref([])
const input = ref(null)
const total = ref(0)
const current_user_id = Number(localStorage.getItem('user_id'))    //用户id
onMounted(async () => {
    await get_comments()
    await get_total()
})

watch(props, async (newProps) => {
    newId.value = newProps.id as number
    await get_comments()
})
watch(store.state, async () => {
    await get_comments()
})

const get_comments = async () => {
    try {
        comments.value = await use_get_comments(newId.value, props.type as 'music' | 'mv', current.value, limit.value, current_user_id)
    } catch (error) { console.log(error); }
}

const set_like = async (comment_id: number, user_id: number, like_count: number, is_liked: number) => {
    try {
        await use_to_set_like(comment_id, user_id, like_count, is_liked)
    } catch (error) { console.log(error); }
    await get_comments()
}

// 判断是否已登录，未登则提示
const isLogin = (): boolean => {
    const is_login = store.state.is_login
    if (!is_login) {
        // 未登录
        (input.value as any).blur() //失去焦点
        const to_login = confirm('您暂未登录，是否前往登录页？')
        if (to_login) router.push('/login')
    }
    return is_login
}

// 发布评论
const publish_comment = async () => {
    if (!isLogin()) return
    if (input_comment.value == '') {
        ElNotification({
            title: 'Warning',
            message: '不能发表空评论！',
            type: 'warning',
            duration:1000
        })
        return
    }
    switch (props.type) {
        case 'music':
            try {
                const res = await use_publish_music_comment(current_user_id, newId.value, input_comment.value)
                if (res.code == 200) {
                    ElNotification({
                        
                        message: res.message,
                        type: 'success',
                        duration:1000
                    })
                    get_comments()
                    get_total()
                    input_comment.value = ''
                }
            } catch (error) {
                ElNotification({
                    title: 'Error',
                    message: error as string,
                    type: 'error',
                    duration:1000
                })
            }
            break;
        case 'mv':
            try {
                const res = await use_publish_mv_comment(current_user_id, newId.value, input_comment.value)
                if (res.code == 200) {
                    ElNotification({
                        
                        message: res.message,
                        type: 'success',
                        duration:1000
                    })
                    get_comments()
                    get_total()
                    input_comment.value = ''
                }
            } catch (error) {
                ElNotification({
                    title: 'Error',
                    message: error as string,
                    type: 'error',
                    duration:1000
                })
            }
            break;
    }
}
// 删除评论
const rm_comment = async (comment_id: number, user_id: number) => {
    try {
        await use_rm_comment(comment_id, user_id)
    } catch (error) { console.log(error); }
    get_comments()
    get_total()
}
// 获取评论总数 
const get_total = async () => {
    try {
        total.value = await use_get_comments_total(newId.value, props.type as 'mv' | 'music')
    } catch (error) { console.log(error); }
}
</script>

<style scoped>
#Comments {
    width: 100%;
}

#Comments>ul {
    width: 100%;
    list-style-type: none;
    padding: 0;
}

.avatar {
    width: 3vw;
    height: 3vw;
    margin-right: 5px;
}

.user_comment>.content {
    width: 60vw;
}

.image-slot {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
}

.user_comment {
    display: flex;
    justify-content: space-between;
    align-items: start;
    border-bottom: dotted 1px gray;
    padding: 5px 0;
}

.comment_list {
    display: flex;
    justify-content: space-between;
    align-items: start;
    padding: 5px 0;
    border-bottom: dotted 1px gray;
}

.comment_list>.content {
    width: 65.5vw;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    word-wrap: break-word;
}

.comment_list>.content>div {
    display: flex;
    justify-content: space-between;
}

.comment_list>.content>div>div {
    display: flex;
    align-items: center
}

.icon {
    margin: 2px;
}

.option {
    margin-top: 2px;
    transform: rotate(90deg);
}

@font-face {
    font-family: "iconfont";
    /* Project id 4467624 */
    src: url('//at.alicdn.com/t/c/font_4467624_13uxdxdn3qyd.woff2?t=1717918610935') format('woff2'),
        url('//at.alicdn.com/t/c/font_4467624_13uxdxdn3qyd.woff?t=1717918610935') format('woff'),
        url('//at.alicdn.com/t/c/font_4467624_13uxdxdn3qyd.ttf?t=1717918610935') format('truetype');
}

.iconfont {
    font-family: "iconfont" !important;
    font-size: 18px;
    font-style: normal;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
}

.icon-dianzan_kuai:before {
    content: "\ec8c";
}


/* 按钮 */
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
    justify-content: center;
    width: 5vw;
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
    width: 18em;
    height: 18em;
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
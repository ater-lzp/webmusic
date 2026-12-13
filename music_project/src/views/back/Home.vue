<template>
    <div id="back">
        <ul>
            <li>
                <el-menu class="side_bar" router>
                    <div class="header" @click="to_home">
                        <el-avatar :size="150" :src="admin_info?.data?.cover_url">
                            <img src="/images/user.png" />
                        </el-avatar>
                        <h2>{{ admin_info?.data?.user_name }}</h2>
                    </div>
                    <el-sub-menu index="1">
                        <template #title>
                            <el-icon>
                                <UserFilled />
                            </el-icon>
                            <span>用户管理</span>
                        </template>
                        <el-menu-item index="/admin_home/panel_user">
                            <el-icon>
                                <List />
                            </el-icon>
                            监控面板</el-menu-item>
                        <el-menu-item index="/admin_home/user_list">
                            <el-icon>
                                <List />
                            </el-icon>
                            用户列表</el-menu-item>
                    </el-sub-menu>
                    <el-sub-menu index="2">
                        <template #title>
                            <el-icon>
                                <Headset />
                            </el-icon>
                            <span>音乐管理</span>
                        </template>
                        <el-menu-item index="/admin_home/music_list">
                            <el-icon>
                                <List />
                            </el-icon>
                            音乐列表
                        </el-menu-item>
                        <el-menu-item index="/admin_home/add_music">
                            <template #title>
                                <el-icon>
                                    <CirclePlusFilled />
                                </el-icon>
                                <span>新增音乐</span>
                            </template>
                        </el-menu-item>
                    </el-sub-menu>
                    <el-sub-menu index="3">
                        <template #title>
                            <el-icon>
                                <Comment />
                            </el-icon>
                            <span>评论管理</span>
                        </template>
                        <el-menu-item index="/admin_home/comment_list">
                            <el-icon>
                                <List />
                            </el-icon>
                            评论列表
                        </el-menu-item>
                    </el-sub-menu>
                    <el-menu-item index="/admin_home/about">
                        <template #title>
                            <el-icon>
                                <InfoFilled />
                            </el-icon>
                            <span>关于</span>
                        </template>
                    </el-menu-item>
                </el-menu>
            </li>
            <li>
                <router-view></router-view>
            </li>
        </ul>
    </div>
</template>
<script setup lang="ts">
import { onMounted, ref, Ref, onUnmounted } from "vue";
import { use_is_login } from "../../ts/back/login";
import { useRouter } from "vue-router";
import { use_destroy, use_create_aplayer } from "../../ts/aplayer";
const router = useRouter()
const admin_info: Ref<null | any> = ref(null)
onMounted(async () => {
    use_destroy()
    const admin_id = localStorage.getItem('admin_id')
    if (!admin_id || admin_id == '') {
        router.push('/admin')
        return
    }
    try {
        admin_info.value = await use_is_login(Number(admin_id))
    } catch (error) {
        router.push('/admin')
    }
})

const to_home = () => {
    router.push("/admin_home")
}

onUnmounted(() => {
    use_create_aplayer("music_aplayer")
})
</script>

<style scoped>
#back {
    width: 100%;
    height: 98vh
}

.header {
    width: 100%;
    display: flex;
    justify-content: center;
    flex-direction: column;
    align-items: center;
}

.side_bar {
    padding: 20px 0;
    width: 200px;
    height: 100%
}

#back>ul>li {
    height: 100%
}

#back>ul {
    margin: 0;
    padding: 0;
    list-style-type: none;
    display: flex;
    align-items: center;
    height: 100%;
}

#back>ul>li:nth-child(2) {
    flex: 1;
}
</style>
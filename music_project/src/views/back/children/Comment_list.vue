<template>
    <div id="comment_list">
        <h2>评论列表</h2>
        <el-table :data="comments" stripe v-loading="loading">
            <el-table-column prop="comment_id" label="id" />
            <el-table-column label="头像">
                <template #default="{ row }">
                    <el-avatar :size="60" :src="row.avatar_url">
                        <img src="https://cube.elemecdn.com/e/fd/0fc7d20532fdaf769a25683617711png.png" />
                    </el-avatar>
                </template>
            </el-table-column>
            <el-table-column prop="user_name" label="用户名" />
            <el-table-column label="评论内容" width="300">
                <template #default="{ row }">
                    <el-input :rows="3" type="textarea" v-model="row.content" disabled />
                </template>
            </el-table-column>
            <el-table-column prop="like_count" label="点赞数" />
            <el-table-column label="操作">
                <template #default="{ row }">
                    <el-popconfirm confirm-button-text="是" cancel-button-text="否" icon-color="#626AEF" title="是否禁用该用户?"
                        @confirm="rm_comment(row.comment_id)">
                        <template #reference>
                            <el-button>删除</el-button>
                        </template>
                    </el-popconfirm>
                </template>
            </el-table-column>
        </el-table>
        <el-pagination size="small" background layout="prev, pager, next" :total="total" :page-size="limit"
            @current-change="current_change" class="paging" />
    </div>
</template>

<script setup lang="ts">
import { Ref, ref, onMounted } from "vue";
import { comment } from "../../../ts/request";
import { use_comment_list, use_total, use_rm_comment } from "../../../ts/back/comment";
import { ElNotification } from 'element-plus'

const comments: Ref<comment[]> = ref([])
const current = ref(1)
const limit = ref(50)
const total = ref(0)
const loading = ref(false)
onMounted(async () => {
    await get_comments()
    await get_total()
})

const get_comments = async () => {
    loading.value = true
    try {
        const res = await use_comment_list(current.value, limit.value)
        comments.value = res.data?.comments as comment[]
        loading.value = false
    } catch (error) { console.log(error); }
}

const get_total = async () => {
    try {
        total.value = await use_total()
    } catch (error) { console.log(error); }
}


const current_change = async (index: number) => {
    current.value = index
    await get_comments()
}

const rm_comment = async (comment_id: number) => {
    try {
        const res = await use_rm_comment(comment_id)
        ElNotification({
            message: res.message,
            type: 'success',
            duration: 1000,
        })
        await get_comments()
    } catch (error) { console.log(error); }
}

</script>

<style scoped>
#comment_list {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
}

#comment_list>.el-table {
    flex: 1;
}
</style>
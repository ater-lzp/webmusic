<template>
    <div id="user">
        <h2>用户列表</h2>
        <el-table :data="users" stripe v-loading="loading">
            <el-table-column prop="user_id" label="用户id" />
            <el-table-column label="头像">
                <template #default="{ row }">
                    <el-avatar :size="60" :src="row.avatar_url">
                        {{ row.user_name }}
                    </el-avatar>
                </template>
            </el-table-column>
            <el-table-column prop="user_name" label="用户名" />
            <el-table-column prop="gender" label="性别" />
            <el-table-column prop="age" label="年龄" />
            <el-table-column prop="email" label="邮箱" width="200" />
            <
            <el-table-column label="注册时间" >
                <template #default="{ row }">
                  {{ from_date(row.reg_time) }}
                </template>
            </el-table-column>
            <el-table-column label="状态">
                <template #default="{ row }">
                    {{ row.state ? '正常' : '禁用中' }}
                </template>
            </el-table-column>
            <el-table-column label="操作">
                <template #default="{ row }">
                    <el-button @click="set_state(row.state, row.user_id)" v-if="!row.state"> {{ '取消禁用' }}</el-button>
                    <el-popconfirm confirm-button-text="是" cancel-button-text="否" icon-color="#626AEF" title="是否禁用该用户?"
                        @confirm="set_state(row.state, row.user_id)" v-else>
                        <template #reference>
                            <el-button> {{ '禁用' }}</el-button>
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
import { use_user_list, use_total, use_disable, use_not_disable } from "../../../ts/back/user";
import type { user } from "../../../ts/request";
import { ref, Ref, onMounted } from "vue";
import { ElNotification } from 'element-plus'
import { from_date } from "../../../ts/time";
const users: Ref<user[]> = ref([])
const current = ref(1)
const limit = ref(50)
const total = ref(0)
const loading = ref(false)

onMounted(async () => {
    await get_users()
    await get_total()
})

const get_users = async () => {
    loading.value = true
    try {
        const res = await use_user_list(current.value, limit.value)
        users.value = res.data?.users as user[]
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
    await get_users()
}

const set_state = async (state: number, user_id: number) => {
    let message
    try {
        if (state) {
            const res = await use_disable(user_id)
            message = res.message
        } else {
            const res = await use_not_disable(user_id)
            message = res.message
        }
        ElNotification({
            message,
            type: 'success',
            duration: 1000,
        })
        await get_users()
    } catch (error) { console.log(error); }
}

</script>

<style scoped>
#user {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
}

#user>.el-table {
    flex: 1;
}
</style>
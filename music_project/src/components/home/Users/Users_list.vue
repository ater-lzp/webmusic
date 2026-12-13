<!--
 * @Author: zyl
 * @Date: 2024-06-02 09:15:34
 * @LastEditors: zyllin 1210928465@qq.com
 * @LastEditTime: 2024-07-03 16:14:06
 * @FilePath: \final-project_2024\2024上半学期期末项目\项目源码\music_project\src\components\home\Users\Users_list.vue
-->
<template>
    <div id="User_list">
        
        <el-row class='table'>
            <el-col :span="5" v-for="{ avatar_url, user_name } in userslist as user[]">
                <el-avatar :src="avatar_url">
                    <img src="/images/user.png" class="bg">
                </el-avatar>

                <span class="text_font">{{ user_name }}</span>
            </el-col>
        </el-row>
        <el-pagination background layout="prev, pager, next" :total="total" :page-size="limit" :current-page="current"
            @current-change="change_current" />
    </div>
</template>

<script lang="ts" setup>
import type { user } from '../../../ts/request'
import { defineProps } from 'vue'
 defineProps({
    userslist: {
        type: Array
    },
    limit: {
        type: Number
    },
    current: {
        type: Number
    },
    total: {
        type: Number
    },
    change_current: {
        type: Function
    }
})

</script>


<style scoped>
#User_list {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
}

#User_list .table {
    width: 100%;
    display: flex;
    justify-content: space-evenly;
}

#User_list .table>.el-col {
    display: flex;
    align-items: center;
    flex-direction: column;
    margin: 10px 0;
}

#User_list .table .image-slot,
.el-image {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    border-radius: 50%;
}
</style>
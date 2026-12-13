<template>
    <div id="Artist_list">
        <el-row class="table">
            <el-col :span="5" v-for=" { singer_id, singer_name, avatar_url } in singers as singer[]" :key="singer_id"
                @click="use_to_artist_detail(singer_id, router)">
                <el-avatar :src="avatar_url">
                    <img src="/images/singer.png" class="bg" />
                </el-avatar>
                <span class="text_font">{{ singer_name }}</span>
            </el-col>
        </el-row>
        <el-pagination background layout="prev, pager, next" :total="total" :page-size="limit" :current-page="current"
            @current-change="change_current" />
    </div>
</template>

<script setup lang="ts">
import { singer } from "../../../ts/request";
import { defineProps } from "vue";
import { useRouter } from "vue-router";
import { use_to_artist_detail } from '../../../ts/Artist/artist_detail'

let router = useRouter()
 defineProps({
    singers: {
        type: Array
    },
    total: {
        type: Number
    },
    limit: {
        type: Number
    },
    current: {
        type: Number
    },
    change_current: {
        type: Function
    }
})

</script>

<style scoped>
#Artist_list {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
}

#Artist_list>.table {
    width: 100%;
    display: flex;
    justify-content: space-evenly;
}

#Artist_list>.table>.el-col {
    display: flex;
    align-items: center;
    flex-direction: column;
    margin: 10px 0;
}

#Artist_list>.table .el-image,
.image-slot {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    border-radius: 50%;
}
</style>
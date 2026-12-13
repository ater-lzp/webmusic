<template>
    <div id="Mv_list">

        <el-row class="table">
            <el-col :span="7" class="margin-y-10 bg"
                v-for=" ({ mv_id, mv_name, cover_url, play_count, singers, public_time }, index) in mvs as mv[]"
                :key="mv_id">
                <el-image :src="cover_url" fit="contain" style="width: 100%; "
                    @click="use_to_mv_detail((mvs as mv[])[index].mv_id, router)">
                    <template #error>
                        <div class="image-slot bg gray_font">
                            <el-icon>
                                <Picture />
                            </el-icon>
                            封面
                        </div>
                    </template>
                </el-image>
                <span class="title text_font margin-5" @click="use_to_mv_detail((mvs as mv[])[index].mv_id, router)">{{
                    use_name_limit(mv_name, 15)
                }}</span>
                <div class="singers gray_font margin-5"> <span v-for=" ({ singer_id, singer_name }, i) in singers "
                        :key="i" @click="use_to_artist_detail(singer_id, router)" class="hover-underline margin-right-8">{{
                            singer_name }}
                    </span>
                </div>
                <div class="count gray_font margin-5"> <el-icon>
                        <VideoCamera />
                    </el-icon> <span class="margin-right-8">{{ play_count }}</span> <span >{{ from_date(public_time) }}</span> </div>
            </el-col>
        </el-row>
        <el-pagination background layout="prev, pager, next" :total="total" :page-size="limit" :current-page="current"
            @current-change="change_current" />
    </div>
</template>

<script setup lang="ts">
import { mv } from "../../../ts/request";
import { from_date } from '../../../ts/time'
import { defineProps } from "vue";
import { useRouter } from "vue-router";
import { use_name_limit } from "../../../ts/name_limit";
import { use_to_mv_detail } from "../../../ts/Mv/mv_detail";
import { use_to_artist_detail } from "../../../ts/Artist/artist_detail";
let router = useRouter()
 defineProps({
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
    },
    mvs: {
        type: Array
    }
})

</script>

<style scoped>
#Mv_list {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
}

#Mv_list .table {
    width: 100%;
    display: flex;
    justify-content: space-evenly;
}

#Mv_list .table>.el-col {
    display: flex;
    align-items: start;
    flex-direction: column;
}

#Mv_list .image-slot {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
}

#Mv_list .title,
.singers {
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
}

#Mv_list .count {
    display: flex;
    align-items: center;
}
</style>
<template>
    <div id="Album_list">
        <el-row class="table">
            <el-col class="margin-y-10 bg" :span="5"
                v-for=" { album_id, album_name, singer_name, singer_id, cover_url } in albums as album[]">
                <el-image :src="cover_url" fit="contain" style="width: 100%;"
                    @click="use_to_album_detail(album_id, router)">
                    <template #error>
                        <div class="image-slot">
                            <img src="/images/cd.jpg" width="100%" @click="use_to_album_detail(album_id, router)" />
                        </div>
                    </template>
                </el-image>
                <span class="text_font" @click="use_to_album_detail(album_id, router)">{{ use_name_limit(album_name, 20)
                    }}</span>
                <span class="gray_font hover-underline" @click="use_to_artist_detail(singer_id, router)">
                    {{ singer_name }}
                </span>
            </el-col>
        </el-row>
        <el-pagination background layout="prev, pager, next" :total="total" :page-size="limit" :current-page="current"
            @current-change="change_current" />
    </div>
</template>

<script setup lang="ts">
import { defineProps } from "vue";
import { useRouter } from "vue-router";
import { album } from "../../ts/request";
import { use_name_limit } from "../../ts/name_limit";
import { use_to_artist_detail } from "../../ts/Artist/artist_detail";
import { use_to_album_detail } from "../../ts/album_detail";
const router = useRouter()
defineProps({
    albums: { type: Array },
    total: { type: Number },
    limit: { type: Number },
    current: { type: Number },
    change_current: { type: Function }
})
</script>

<style scoped>
#Album_list {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
}


#Album_list .table {
    width: 100%;
    display: flex;
    justify-content: space-evenly;
}

#Album_list .table>.el-col {
    display: flex;
    align-items: start;
    flex-direction: column;
}

#Album_list .table>.el-col>span {
    display: flex;
    align-items: center;
}
</style>
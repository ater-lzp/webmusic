<template>
    <div id="List">
        <el-table ref="singleTableRef" :data="datalist" highlight-current-row style="width: 100%"
            @current-change="handleCurrentChange" stripe>
            <el-table-column type="index" label="排行" width="60" :index="current_index">
            </el-table-column>
            <el-table-column width="350">
                <template #header>
                    <div class="center"><span>歌曲</span> <el-icon size="18" class="ico text_font"
                            @click="use_add_music_list(datalist as music[])">
                            <VideoPlay />
                        </el-icon></div>
                </template>
                <template #default="{ row }">
                    <div class="music_item">
                        <!-- <el-image style="width: 5vw; height: 5vw" :src="row.img_url" fit="contain" class="img" /> -->
                        <el-avatar style="width: 5vw; height: 5vw" :src="row.img_url" class="img" shape="square">
                            <img src="/images/cd.jpg" />
                        </el-avatar>
                        <el-icon size="16" class="ico text_font" @click="use_add_music(row)">
                            <VideoPlay />
                        </el-icon>
                        <span class="name text_font" @click="use_to_music_detail(row.music_id, router)">{{
                            use_name_limit(row.music_name, 15) }}</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label="歌手">
                <template #default="{ row: { singers } }">
                    <span v-for=" ({ singer_name, singer_id }, index) in singers" :key="index"
                        class="hover-underline hover-underine margin-right-8"
                        @click="use_to_artist_detail(singer_id, router)">{{
                            `${use_name_limit(singer_name, 15)}` }}
                    </span>
                </template>
            </el-table-column>
            <el-table-column label="专辑" width="200">
                <template #default="{ row: { album_name, album_id } }">
                    <span class=" hover-underline " @click="use_to_album_detail(album_id, router)">{{
                        use_name_limit(album_name, 15) }}</span>
                </template>
            </el-table-column>
            <el-table-column label="时长" width="90">
                <template #default="{ row: { length } }">
                    <span>{{ format_time(length) }}</span>
                </template>
            </el-table-column>
        </el-table>
    </div>
</template>

<script setup lang="ts">
import { ref, defineProps } from "vue";
import { useRouter } from "vue-router";
import { music } from '../ts/request'
import { format_time } from '../ts/time'
import { use_name_limit } from "../ts/name_limit";
import { use_add_music, use_add_music_list } from "../ts/aplayer";
import { use_to_music_detail } from "../ts/music_detail";
import { use_to_artist_detail } from "../ts/Artist/artist_detail";
import { use_to_album_detail } from "../ts/album_detail";
const props = defineProps({
    datalist: {
        type: Array
    },
    current: {
        type: Number
    },
    limit: {
        type: Number
    },
    router: {
        type: Object
    }
})
// element-table
import { ElTable } from 'element-plus'
const router = useRouter()

const currentRow = ref()
const singleTableRef = ref<InstanceType<typeof ElTable>>()

// const setCurrent = (row?: music): void => {
//     singleTableRef.value!.setCurrentRow(row)
// }
const handleCurrentChange = (val: music | undefined): void => {
    currentRow.value = val
}
const current_index = (index: number): number => {
    return (index + 1) + ((props.current as number - 1) * (props.limit as number))
}
</script>

<style scoped>
#List {
    width: 100%;
}

.music_item {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
}

.ico {
    margin: 0 5px;
}

.music_item>.name {
    width: 60%;
}

.center {
    display: flex;
    align-items: center
}
</style>
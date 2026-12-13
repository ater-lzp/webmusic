<template>
    <div id="Song_sheet_list">
        <el-row class="table">
            <el-col :span="5" class="bg margin-y-10" id="box"
                v-for=" { playlist_id, playlist_name, collect_count, cover_url } in playlists as playlist[]"
                @mouseenter="enter" @mouseleave="leave">
                <el-popconfirm confirm-button-text="是" cancel-button-text="否" icon-color="#626AEF" title="是否删除该歌单？"
                    @confirm="confirmEvent(playlist_id)" width="160" :hide-after="0">
                    <template #reference>
                        <el-icon v-if="delete" class="delete">
                            <Delete />
                        </el-icon>
                    </template>
                </el-popconfirm>
                
                <div :style="{'background-image': `url(${cover_url})`}" class="img" @click="use_to_song_sheet_detail(playlist_id, router)"></div>
               
               <span class="text_font margin-5" @click="use_to_song_sheet_detail(playlist_id, router)">{{
                    use_name_limit(playlist_name,
                        12) }}</span>

                <span class="gray_font margin-5">
                    <el-icon>
                        <StarFilled />
                    </el-icon>
                    {{ collect_count }}次
                </span>
            </el-col>
        </el-row>
        <el-pagination background layout="prev, pager, next" :total="total" :page-size="limit" :current-page="current"
            @current-change="change_current" />
    </div>
</template>

<script setup lang="ts">
import type { playlist } from "../../../ts/request";
import { useRouter } from 'vue-router'
import { use_to_song_sheet_detail } from "../../../ts/Song_sheet/playlist_detail";
import { defineProps } from "vue";
import { use_name_limit } from "../../../ts/name_limit";
import { use_rm_playlist } from "../../../ts/MyMusic/createplaylist";
import { defineEmits } from "vue";
let router = useRouter()
const props = defineProps({
    playlists: { type: Array },
    total: { type: Number },
    limit: { type: Number },
    current: { type: Number },
    change_current: { type: Function },
    delete: { type: Boolean, defualt: false }
})
const user_id = Number(localStorage.getItem('user_id'))
const emit = defineEmits(['deleted'])
const enter = (e: any) => {
    if (props.delete)
        e.target.firstElementChild.style.display = 'block'
}
const leave = (e: any) => {
    if (props.delete)
        e.target.firstElementChild.style.display = 'none'
}
const confirmEvent = async (playlist_id: number) => {
    // 删除歌单
    try {
        const res = await use_rm_playlist(playlist_id, user_id)
        emit('deleted',res.message )
    } catch (error) { console.log(error); }
}
</script>

<style scoped>
#Song_sheet_list {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
}

#Song_sheet_list .table {
    width: 100%;
    display: flex;
    justify-content: space-evenly;
}

#Song_sheet_list .table>.el-col {
    display: flex;
    align-items: start;
    flex-direction: column;
}

#Song_sheet_list .table>.el-col>span {
    display: flex;
    align-items: center;
}

#box {
    position: relative;
}

#box>.delete {
    position: absolute;
    color: #2196F3;
    font-size: x-large;
    border-radius: 5px;
    margin: 2px;
    background-color: rgba(211, 211, 211, 0.7);
    display: none;
}

#box>.delete:hover {
    color: #F44336;
}

.img{
    width: 100%;
    background-size: cover;
    box-sizing: border-box; /* 使得宽度和高度包括内边距 */
  padding-top: 100%; /* 使得高度等于宽度 */
}

</style>
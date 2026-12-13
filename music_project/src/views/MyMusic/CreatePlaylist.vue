<template>
    <div class="bg">
        <div id="create_playlist" v-loading.lock="loading" element-loading-text="加载中...">
            <div id="create_buttom" @click="dialogVisible = true">
                <el-tooltip content="创建歌单" placement="bottom" effect="light">
                    <el-icon size="40" class="active_color">
                        <CirclePlusFilled />
                    </el-icon>
                </el-tooltip>
            </div>

            <el-dialog v-model="dialogVisible" title="创建歌单" width="600" :before-close="handleClose">

                <el-form :label-position="labelPosition" label-width="auto" :model="formLabelAlign"
                    style="max-width: 600px">
                    <el-form-item label="封面">
                        <div class="avatar" style="height: 100px;width: 100px;">
                            <input type="file" name="cover" @change="priview_avatar" ref="cover_node">
                            <el-avatar shape="square" :size="100" fit="fit" :src="formLabelAlign.cover_url">
                                请上传封面
                            </el-avatar>
                        </div>
                    </el-form-item>
                    <el-form-item label="歌单名">
                        <el-input v-model="formLabelAlign.playlist_name" />
                    </el-form-item>
                    <el-form-item label="歌单描述">
                        <el-input v-model="formLabelAlign.desc" type="textarea" />
                    </el-form-item>
                    <el-form-item label="分类">
                        <el-select v-model="formLabelAlign.category_id" placeholder="请选择歌单分类">
                            <el-option v-for="item in options" :key="item.value" :label="item.label"
                                :value="item.value" />
                        </el-select>
                    </el-form-item>
                </el-form>

                <template #footer>
                    <div class="dialog-footer">
                        <el-button @click="dialogVisible = false">取消</el-button>
                        <el-button type="primary" @click="submit">
                            创建歌单
                        </el-button>
                    </div>
                </template>
            </el-dialog>

            <el-empty description="没有数据" v-if="!playlists || !playlists.length" />

            <Song_sheet_list :playlists="playlists" :total="total" :limit="limit" :current="current"
                :change_current="change_current" v-else :delete="true" @deleted="handleDeleted" />
        </div>
    </div>
</template>

<script setup lang="ts">
import { Ref, ref, watch, reactive, onMounted, computed } from "vue";
import type { playlist, category } from "../../ts/request";
import { use_get_user_user_playlist, use_upload_image, use_create_playlist } from "../../ts/MyMusic/createplaylist";
import { get_categories } from "../../ts/Song_sheet/get_datalist";
import Song_sheet_list from "../../components/home/SongSheet/Song_sheet_list.vue";
import { useStore } from "vuex";
import { ElNotification } from 'element-plus'

const store = useStore()
const playlists: Ref<playlist[]> = ref([]) //定义歌单列表
const current: Ref<number> = ref(1) //定义当前分页
const limit: number = 9 //定义分页数量
const total: Ref<number> = ref(0) //歌单总数
const user_id = Number(localStorage.getItem('user_id'))
const loading = ref(true)
watch(store.state, () => {
    get_playlist()
})

//切换分页器
const change_current = async (page: number) => {
    loading.value = true
    current.value = page
    await get_playlist()
    loading.value = false
}
const get_playlist = async () => {
    try {
        playlists.value = await use_get_user_user_playlist(user_id, current.value, limit)
    } catch (error) { console.log(error); }
}

const handleDeleted = async(message: string) => {
    await get_playlist()
    ElNotification({  message, type: 'success', duration: 1000 })
}

import { ElMessageBox } from 'element-plus'

const dialogVisible = ref(false)

const handleClose = (done: () => void) => {
    ElMessageBox.confirm('你确定要取消创建歌单吗?')
        .then(() => {
            done()
        })
        .catch(() => {
            // catch errorx`
        })
}

import type { FormProps } from 'element-plus'

const labelPosition = ref<FormProps['labelPosition']>('left')

const formLabelAlign = reactive({
    playlist_name: '',
    desc: '',
    category_id: '',
    cover_url: ''
})

const categories: Ref<category[]> = ref([])

const get_category_list = async () => {
    try {
        categories.value = await get_categories()
    } catch (error) { console.log(error); }
}

onMounted(async () => {
    await get_category_list()
    await get_playlist()
    loading.value = false
})

const options = computed(() => {
    const arr: any[] = []
    categories.value.forEach(({ category_id, category_name }) => {
        arr.push({ value: category_id, label: category_name })
    })
    return arr
})

const priview_avatar = (e: any) => {
    const reader = new FileReader();
    const avatar = e.target.files[0]
    reader.onload = function (e) {
        formLabelAlign.cover_url = e.target?.result as string
    };
    reader.readAsDataURL(avatar)
}
const cover_node: Ref<null | any> = ref(null)


// 提交表单
const submit = async () => {
    const { category_id, cover_url, desc, playlist_name } = formLabelAlign
    if (category_id == '' || cover_url == '' || desc == '' || playlist_name == '') {
        ElNotification({ title: 'Warning', message: '请完善表单', type: 'warning', duration: 1000 })
        return
    }
    try {
        const fromData = new FormData()
        fromData.append('cover', cover_node.value.files[0])
        const res = await use_upload_image(fromData)
        if (res.code != 200) {
            ElNotification({ title: 'Warning', message: '图片上传失败', type: 'warning', duration: 1000 })
            return
        } else formLabelAlign.cover_url = res.data?.filename as string
    } catch (error) { console.log(error); }
    try {
        const res = await use_create_playlist(user_id, playlist_name, formLabelAlign.cover_url, desc, Number(category_id))
        if (res.code == 200) {
            ElNotification({  message: res.message, type: 'success', duration: 1000 })
            dialogVisible.value = false
            get_playlist()
        } else ElNotification({ title: 'Warning', message: res.message, type: 'warning', duration: 1000 })
    } catch (error) { console.log(error); }
}

</script>

<style scoped>
#create_playlist {
    width: 70%;
    margin: auto;
    box-shadow: 0 0 1px 1px lightgray;
    min-height: 700px;
    background-color: white;
}

#create_buttom {
    width: 100%;
    text-align: end;
}

.avatar {
    position: relative;
}

.avatar>input {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    opacity: 0;
    border: solid 1px;
}
</style>
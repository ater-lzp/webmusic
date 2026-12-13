<template>
    <div id="music">
        <!-- 音乐列表 -->
        <h2>音乐列表</h2>
        <el-table :data="musics" stripe v-loading="loading">
            <el-table-column prop="music_id" label="id" />
            <el-table-column label="封面">
                <template #default="{ row }">
                    <el-avatar :size="60" :src="row.img_url">
                        <img src="/images/cd.jpg" />
                    </el-avatar>
                </template>
            </el-table-column>
            <el-table-column prop="music_name" label="歌曲名称" />
            <el-table-column label="音频" width="300">
                <template #default="{ row }">
                    <audio :src="row.url" controls></audio>
                </template>
            </el-table-column>
            <el-table-column label="歌手">
                <template #default="{ row }">
                    <span v-for=" { singer_name, singer_id } in row.singers" :key="singer_id">{{ singer_name
                        }}&emsp;</span>
                </template>
            </el-table-column>
            <el-table-column prop="album_name" label="专辑" />
            <el-table-column label="时长">
                <template #default="{ row }">
                    {{ format_time(row.length) }}
                </template>
            </el-table-column>
            <el-table-column label="操作" width="180">
                <template #default="{ row }">
                    <el-button @click="edit_music(row)">编辑</el-button>

                    <el-popconfirm confirm-button-text="是" cancel-button-text="否" icon-color="#626AEF" title="是否禁用该用户?"
                        @confirm="rm_music(row)">
                        <template #reference>
                            <el-button>删除</el-button>
                        </template>
                    </el-popconfirm>
                </template>
            </el-table-column>
        </el-table>
        <!-- 分页 -->
        <el-pagination size="small" background layout="prev, pager, next" :total="total" :page-size="limit"
            @current-change="current_change" class="paging" />
        <!-- 模态框 -->
        <el-dialog v-model="dialogFormVisible" title="修改音乐" width="600">
            <el-form ref="ruleFormRef" style="max-width: 600px" :model="ruleForm" status-icon :rules="rules"
                label-width="auto" class="demo-ruleForm" v-loading="loading">
                <el-form-item label="歌曲名" prop="music_name">
                    <el-input v-model="ruleForm.music_name" autocomplete="off" />
                </el-form-item>
                <el-form-item label="封面" prop="img_blob">
                    <input type="file" ref="cover" @change="verify_image">
                </el-form-item>
                <el-form-item label="音频" prop="music_blob">
                    <input type="file" ref="audio" @change="verify_audio">
                </el-form-item>
                <el-form-item label="歌词" prop="lyric_blob">
                    <input type="file" ref="text" @change="verify_lyric">
                </el-form-item>
                <el-form-item label="时长" prop="length">
                    <el-input v-model="ruleForm.length" autocomplete="off" />
                </el-form-item>
            </el-form>
            <template #footer>
                <div class="dialog-footer">
                    <el-button @click="dialogFormVisible = false">取消</el-button>
                    <el-button type="primary" @click="submitForm(ruleFormRef)">保存修改</el-button>
                </div>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import type { music } from "../../../ts/request";
import { Ref, ref, onMounted, reactive } from "vue";
import { use_music_list, use_total, use_rm_music, use_upload_image, use_upload_lyric, use_upload_music, use_edit_music, use_rm_file } from "../../../ts/back/music";
import { format_time, use_from_timestamp } from "../../../ts/time";
import { ElNotification } from 'element-plus'
const cover: Ref<null | any> = ref(null)
const audio: Ref<null | any> = ref(null)
const text: Ref<null | any> = ref(null)
const musics: Ref<music[]> = ref([])
const current = ref(1)
const limit = ref(50)
const total = ref(0)
const dialogFormVisible = ref(false)
const current_music_id = ref(0) //当前选择的音乐id
const loading = ref(false)
// 链接地址
const url: Ref<{
    url: string,
    img_url: string,
    lyric_url: string
}> = ref({ url: '', img_url: '', lyric_url: '' })

onMounted(async () => {
    await get_musics()
    await get_total()
})
const get_musics = async () => {
    loading.value = true
    try {
        const res = await use_music_list(current.value, limit.value)
        musics.value = res.data?.musics as music[]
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
    await get_musics()
}

// 删除音乐
const rm_music = async (current_music: music) => {
    const { url: music_url, img_url, lyrics_url } = current_music
    loading.value = true
    current_music_id.value = current_music.music_id
    url.value.url = music_url.split('/')[music_url.split('/').length - 1]
    url.value.img_url = img_url.split('/')[img_url.split('/').length - 1]
    url.value.lyric_url = lyrics_url.split('/')[lyrics_url.split('/').length - 1]
    try {
        await use_rm_file(url.value.img_url, 'image')
    } catch (error) { console.log(error); }
    try {
        await use_rm_file(url.value.lyric_url, 'lyric')
    } catch (error) { console.log(error); }
    try {
        await use_rm_file(url.value.url, 'music')
    } catch (error) { console.log(error); }
    try {
        const res = await use_rm_music(current_music_id.value)
        ElNotification({
            message: res.message,
            type: 'success',
            duration: 1000
        })
        await get_musics()
        loading.value = false
    } catch (error) { console.log(error); }
}

// 修改音乐
const edit_music = (current_music: music) => {
    const { music_id, length, music_name, url: music_url, img_url, lyrics_url } = current_music
    current_music_id.value = music_id
    dialogFormVisible.value = true
    ruleForm.length = format_time(length) //*
    ruleForm.music_name = music_name
    url.value.url = music_url.split('/')[music_url.split('/').length - 1]
    url.value.img_url = img_url.split('/')[img_url.split('/').length - 1]
    url.value.lyric_url = lyrics_url.split('/')[lyrics_url.split('/').length - 1]
}

const verify_length = (_rule: any, value: any, callback: any) => {
    if (value == '')
        callback(new Error("不能为空"))
    const regExp = /\d{2}:\d{2}/
    if (regExp.test(value)) {
        callback()
    } else callback(new Error('时间格式为:xx:xx:xx(时:分:秒)'))
}
const verify_empty = (_rule: any, value: any, callback: any) => {
    if (value == '') {
        callback(new Error("不能为空"))
    } else callback()
}

import type { FormInstance, FormRules } from 'element-plus'

const ruleFormRef = ref<FormInstance>()

const ruleForm = reactive({
    music_name: '', //歌名
    img_blob: '',
    music_blob: '',
    length: '', //时长
    lyric_blob: ''
})

const rules = reactive<FormRules<typeof ruleForm>>({
    length: [{ validator: verify_length, trigger: 'blur' }],
    music_name: [{ validator: verify_empty, trigger: 'blur' }]
})

// 验证提交
const submitForm = (formEl: FormInstance | undefined) => {
    const result = confirm("是否保存修改？")
    if (!result) return
    if (!formEl) return
    formEl.validate(async (valid) => {
        if (valid) {
            loading.value = true
            await to_submit()
            await get_musics()
            loading.value = false
        } else {
            console.log('error submit!')
        }
    })
}

// const resetForm = (formEl: FormInstance | undefined) => {
//     cover.value.value = ''
//     audio.value.value = ''
//     text.value.value = ''
//     if (!formEl) return
//     formEl.resetFields()
// }

/**
 * 提交
 */
async function to_submit() {
    try { //上传歌曲
        if (ruleForm.music_blob != '') {
            const formData = new FormData()
            formData.append('music', ruleForm.music_blob)
            const res = await use_upload_music(formData)
            url.value.url = res.data?.filename as string
        }
    } catch (error) { console.log(error); }
    try { //上传歌词
        if (ruleForm.lyric_blob != '') {
            const formData = new FormData()
            formData.append('lyric', ruleForm.lyric_blob)
            const res = await use_upload_lyric(formData)
            url.value.lyric_url = res.data?.filename as string
        }
    } catch (error) { console.log(error); }
    try { //上传图片
        if (ruleForm.img_blob != '') {
            const formData = new FormData()
            formData.append('cover', ruleForm.img_blob)
            const res = await use_upload_image(formData)
            url.value.img_url = res.data?.filename as string
        }
    } catch (error) { console.log(error); }
    try {
        const { img_url, url: music_url, lyric_url } = url.value
        const res = await use_edit_music({ music_id: current_music_id.value, music_name: ruleForm.music_name, length: use_from_timestamp(ruleForm.length), url: music_url, img_url, lyrics_url: lyric_url })
        ElNotification({
            message: res.message,
            type: 'success',
            duration: 1000
        })
        dialogFormVisible.value = false
    } catch (error) { console.log(error); }
}

// file校验
const verify_image = (e: any) => {
    const file = e.target.files[0]
    if ((file.type as string).startsWith('image/')) {
        ruleForm.img_blob = file
    } else {
        ElNotification({
            title: 'Warning',
            message: '您选择的文件不是图片',
            type: 'warning',
            duration: 1000
        })
        e.target.value = ''
    }
}
const verify_audio = (e: any) => {
    const file = e.target.files[0]
    if ((file.type as string).startsWith('audio/')) {
        ruleForm.music_blob = file
    } else {
        ElNotification({
            title: 'Warning',
            message: '您选择的文件不是音频',
            type: 'warning',
            duration: 1000
        })
        e.target.value = ''
    }
}
const verify_lyric = (e: any) => {
    const file = e.target.files[0]
    if ((file.type as string).startsWith('text/')) {
        ruleForm.lyric_blob = file
    } else {
        ElNotification({
            title: 'Warning',
            message: '您选择的文件不是文本',
            type: 'warning',
            duration: 1000
        })
        e.target.value = ''
    }
}

</script>


<style scoped>
audio {
    width: 100%;
}

#music {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
}

#music>.el-table {
    flex: 1;
}
</style>
<template>

    <div id="add_music">

        <el-card style="max-width: 600px" v-loading="loading">
            <h2 style="text-align: center">新增音乐</h2>
            <el-form ref="ruleFormRef" :model="ruleForm" status-icon :rules="rules" label-width="auto"
                class="demo-ruleForm form_style">

                <el-form-item label="歌曲名称" prop="music_name">
                    <el-input v-model="ruleForm.music_name" autocomplete="off" />
                </el-form-item>

                <el-form-item label="音频" prop="music_blob">
                    <input type="file" @change="verify_audio">
                </el-form-item>
                <el-form-item label="封面" prop="img_blob">
                    <input type="file" @change="verify_image">

                </el-form-item>
                <el-form-item label="歌词" prop="lyric_blob">
                    <input type="file" @change="verify_lyric">
                </el-form-item>

                <el-form-item label="专辑" prop="album_id">
                    <el-cascader filterable v-model="ruleForm.album_id" :options="options_albums" placeholder="请选择专辑" />
                </el-form-item>

                <el-form-item label="歌手" prop="singers">
                    <el-cascader filterable v-model="ruleForm.singers" :options="options_singers"
                        :props="{ multiple: true }" placeholder="请选择歌手" @change="test" />
                </el-form-item>

                <el-form-item label="歌曲时长" prop="length">
                    <el-input v-model="ruleForm.length" autocomplete="off" />
                </el-form-item>

                <el-form-item class="form_btn">
                    <el-button type="primary" @click="submitForm(ruleFormRef)">
                        上传
                    </el-button>
                    <el-button @click="resetForm(ruleFormRef)">重置</el-button>
                </el-form-item>
            </el-form>

        </el-card>

    </div>

</template>

<script lang="ts" setup>
import { reactive, ref, Ref, onMounted, computed } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import { ElNotification } from 'element-plus'
import { use_albums, use_singers, use_submit_music, use_upload_image, use_upload_lyric, use_upload_music } from "../../../ts/back/music";
import { use_from_timestamp } from "../../../ts/time";
const ablums: Ref<any[]> = ref([])
const singers: Ref<any[]> = ref([])
const loading = ref(false)
onMounted(async () => {
    try {
        ablums.value = await use_albums()
    } catch (error) { console.log(error); }
    try {
        singers.value = await use_singers()
    } catch (error) { console.log(error); }
})

const ruleFormRef = ref<FormInstance>()

const verify_empty = (_rule: any, value: any, callback: any) => {
    if (value == '') {
        callback(new Error("不能为空"))
    } else callback()
}

const verify_length = (_rule: any, value: any, callback: any) => {
    if (value == '')
        callback(new Error("不能为空"))
    const regExp = /\d{2}:\d{2}/
    if (regExp.test(value)) {
        callback()
    } else callback(new Error('时间格式为:xx:xx:xx(时:分:秒)'))
}

interface ruleFrom_interface {
    "music_name"?: string,
    "length"?: string,
    "url"?: string,
    "lyrics_url"?: string,
    "img_url"?: string,
    "album_id"?: any,
    "singers"?: any,
    img_blob?: any,
    music_blob?: any,
    lyric_blob?: any
}
const ruleForm: ruleFrom_interface = reactive({
    music_name: '',
    length: '',
    music_blob: '',
    url: '',
    lyric_blob: '',
    lyrics_url: '',
    img_blob: '',
    'album_id': 0,
    'img_url': '',
    singers: []
})
const rules = reactive<FormRules<typeof ruleForm>>({
    music_name: [{ validator: verify_empty, trigger: 'blur' }],
    length: [{ validator: verify_length, trigger: 'blur' }],
    music_blob: [{ validator: verify_empty, trigger: 'blur' }]
})

const submitForm = (formEl: FormInstance | undefined) => {
    if (!formEl) return
    formEl.validate(async (valid) => {
        if (valid) {
            loading.value = true
            await to_submit()
            loading.value = false
        } else {
            console.log('error submit!')
        }
    })
}

const resetForm = (formEl: FormInstance | undefined) => {
    if (!formEl) return
    formEl.resetFields()
}

const options_albums = computed(() => {
    const arr: any[] = []
    ablums.value.forEach(({ album_id, album_name }) => {
        arr.push({ value: album_id, label: album_name })
    })
    return arr
})

const options_singers = computed(() => {
    const arr: any[] = []
    singers.value.forEach(({ singer_id, singer_name }) => {
        arr.push({ value: { singer_id }, label: singer_name })
    })
    return arr
})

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

async function to_submit() {
    try { //上传歌曲
        if (ruleForm.music_blob != '') {
            const formData = new FormData()
            formData.append('music', ruleForm.music_blob)
            const res = await use_upload_music(formData)
            ruleForm.url = res.data?.filename as string
        }
    } catch (error) { console.log(error); }
    try { //上传歌词
        if (ruleForm.lyric_blob != '') {
            const formData = new FormData()
            formData.append('lyric', ruleForm.lyric_blob)
            const res = await use_upload_lyric(formData)
            ruleForm.lyrics_url = res.data?.filename as string
        }
    } catch (error) { console.log(error); }
    try { //上传图片
        if (ruleForm.img_blob != '') {
            const formData = new FormData()
            formData.append('cover', ruleForm.img_blob)
            const res = await use_upload_image(formData)
            ruleForm.img_url = res.data?.filename as string
        }
    } catch (error) { console.log(error); }
    try {
        const { img_url, url: music_url, lyrics_url, album_id, singers } = ruleForm
        const new_singers: any[] = []
        singers?.forEach((obj: any) => {
            new_singers.push(obj[0])
        });
        const res = await use_submit_music({
            music_name: ruleForm.music_name,
            length: use_from_timestamp(ruleForm.length as string),
            url: music_url,
            img_url,
            lyrics_url,
            album_id: album_id?.[0] ? album_id?.[0] : null,
            singers: new_singers,
        })
        ElNotification({
            message: res.message,
            type: 'success',
            duration: 1000
        })
    } catch (error) { console.log(error); }
}
function test() {
    console.log(ruleForm.singers);

}
</script>

<style scoped>
#add_music {
    width: 100%;
    height: 100%;
    /* background-color: aliceblue; */
    display: flex;
    justify-content: center;
    align-items: center
}

.form_style {
    width: 550px;
}
.form_btn .el-button{
    margin: 0 auto;
}
</style>
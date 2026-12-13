<template>
    <div id="Setting">
        <el-container direction="vertical">
            <Headers />
            <el-main class="main">
                <div class=" main flex-x-center-y-center">
                    <el-tabs type="border-card" tab-position="left" v-model="active_tab" class="panel">
                        <el-tab-pane label="个人信息" :name="0" class="user_info">

                            <el-form ref="user_info_ruleFormRef" style="max-width: 600px;min-width: 400px"
                                :model="user_info_ruleForm" status-icon :rules="user_info_rules" label-width="auto"
                                class="demo-user_info_ruleForm" label-position="left">

                                <el-form-item label="用户id" prop="user_id">
                                    <el-input v-model="user_info_ruleForm.user_id" disabled />
                                </el-form-item>
                                <el-form-item label="用户名" prop="user_name">
                                    <el-input v-model="user_info_ruleForm.user_name" placeholder="输入用户名" />
                                </el-form-item>
                                <el-form-item label="头像" prop="avatar_url">
                                    <div class="avatar" style="height: 100px;width: 100px;">
                                        <input type="file" name="avatar" @change="priview_avatar" ref="avatar_node">
                                        <el-avatar shape="square" :size="100" fit="fit"
                                            :src="user_info_ruleForm.avatar_url">{{
                                                user_info_ruleForm.user_name }}
                                        </el-avatar>
                                    </div>
                                </el-form-item>
                                <el-form-item label="邮箱" prop="email">
                                    <el-input v-model="user_info_ruleForm.email" placeholder="输入邮箱" />
                                </el-form-item>
                                <el-form-item label="性别" prop="gender">
                                    <el-radio-group v-model="user_info_ruleForm.gender" class="ml-4">
                                        <el-radio value="男" size="small">男</el-radio>
                                        <el-radio value="女" size="small">女</el-radio>
                                    </el-radio-group>
                                </el-form-item>
                                <el-form-item label="年龄" prop="age">
                                    <el-input v-model="user_info_ruleForm.age" type="number" placeholder="输入年龄" />
                                </el-form-item>
                                <el-form-item label="注册时间" prop="reg_time">
                                    <el-input v-model="user_info_ruleForm.reg_time" disabled />
                                </el-form-item>
                                <el-form-item>
                                    <el-button type="primary"
                                        @click="submitForm(user_info_ruleFormRef)">保存修改</el-button>
                                </el-form-item>
                            </el-form>
                        </el-tab-pane>
                        <el-tab-pane label="修改密码" :name="1" class="update_password">
                            <el-form ref="password_ruleFormRef" style="max-width: 600px;min-width: 400px"
                                :model="password_ruleForm" status-icon :rules="password_rules" label-width="auto"
                                class="password_ruleForm" label-position="left">
                                <el-form-item label="原密码" prop="old_password">
                                    <el-input v-model="password_ruleForm.old_password" show-password placeholder="请输入原密码"/>
                                </el-form-item>
                                <el-form-item label="新密码" prop="new_password">
                                    <el-input v-model="password_ruleForm.new_password" show-password  placeholder="请输入新密码"/>
                                </el-form-item>
                                <el-form-item>
                                    <el-button type="primary"
                                        @click="submitForm2(password_ruleFormRef)">保存修改</el-button>
                                </el-form-item>
                            </el-form>
                        </el-tab-pane>
                    </el-tabs>
                </div>
            </el-main>
            <Footer />
        </el-container>
    </div>
</template>

<script setup lang="ts">
import { ref, Ref, reactive, onMounted } from "vue";
import Headers from '../components/Header.vue'
import Footer from '../components/Footer.vue'
import { from_date } from "../ts/time";
import { use_verify_login, use_quit_login } from "../ts/login";
import { useStore } from "vuex";
import { use_update_user_info, use_update_password } from "../ts/setting";
const user_id = Number(localStorage.getItem('user_id'))    //用户id
const store = useStore()
const active_tab = ref(0)
const avatar_node: Ref<any | null> = ref(null) //定义上传头像的节点
// element-puls
import type { FormInstance, FormRules } from 'element-plus'
import { ElNotification } from "element-plus";
const user_info_ruleFormRef = ref<FormInstance>()
const password_ruleFormRef = ref<FormInstance>()
// 验证用户名
const check_user_name = (_rule: any, value: any, callback: any) => {
    if (!value)
        return callback(new Error('请输入用户名'))
    const RegExp = /^[a-zA-Z0-9@_]{5,20}$/
    if (RegExp.test(value)) {
        callback()
    } else callback(new Error("用户只能包含大小写字母/下划线/数字/@，长度为5-20位"))
}
// 验证邮箱
const check_email = (_rule: any, value: any, callback: any) => {
    if (value == '')
        return callback()
    const RegExp = /^[a-zA-Z0-9_.-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z0-9]{2,6}$/
    if (RegExp.test(value)) {
        callback()
    } else callback(new Error("邮箱不合法"))
}
// 验证年龄
const check_age = (_rule: any, value: string, callback: any) => {
    if (value == '')
        return callback()
    const age = parseInt(value)
    if (age >= 1 && age <= 120) {
        callback()
    } else callback(new Error("年龄只能介于1-120之间"))
}
// 验证新密码
const check_new_password = (_rule: any, value: string, callback: any) => {
    if (!value)
        return callback(new Error("请输入新密码"))
    const RegExp = /^(?![0-9]+$)(?![a-zA-Z]+$)[0-9A-Za-z]{6,20}$/
    if (RegExp.test(value)) {
        callback()
    } else callback(new Error("密码有且只能包含大小写字母、数字，长度为6-20位"))
}
// 验证原密码
const check_old_password = (_rule: any, value: string, callback: any) => {
    if (!value)
        return callback(new Error("请输入原密码"))
    callback()
}
// 表单数据
const user_info_ruleForm = reactive({
    user_id: '',
    user_name: '',
    age: '',
    gender: '',
    reg_time: '',
    email: '',
    avatar_url: ''
})
// 表单数据
const password_ruleForm = reactive({
    old_password: '',
    new_password: ''
})

onMounted(async () => {
    let token
    switch (window.localStorage.getItem('checked')) {
        case 'true':
            token = window.localStorage.getItem('token')
            break;
        case 'false':
            token = window.sessionStorage.getItem('token')
            break;
    }
    try {
        if ((user_id) && (token && token != '')) {
            const res = await use_verify_login(user_id)
            if (res.code == 200) {
                user_info_ruleForm.age = String(res.data?.age)
                user_info_ruleForm.avatar_url = res.data?.avatar_url as string
                user_info_ruleForm.email = res.data?.email as string
                user_info_ruleForm.gender = res.data?.gender as string
                user_info_ruleForm.reg_time = from_date(res.data?.reg_time as number)
                user_info_ruleForm.user_id = String(res.data?.user_id)
                user_info_ruleForm.user_name = res.data?.user_name as string
            } else use_quit_login(store)
        } else use_quit_login(store)
    } catch (error) { use_quit_login(store); console.log(error); }
})

// 用户信息校验规则
const user_info_rules = reactive<FormRules<typeof user_info_ruleForm>>({
    user_name: [{ validator: check_user_name, trigger: 'blur' }],
    email: [{ validator: check_email, trigger: 'blur' }],
    age: [{ validator: check_age, trigger: 'blur' }],
})
//用户密码校验规则
const password_rules = reactive<FormRules<typeof password_ruleForm>>({
    new_password: [{ validator: check_new_password, trigger: 'blur' }],
    old_password: [{ validator: check_old_password, trigger: 'blur' }]

})

// 提交用户表单
const submitForm = (formEl: FormInstance | undefined) => {
    if (!formEl) return
    formEl.validate(async (valid) => {
        if (valid) {
            await submit()
        }
    })
}
// 提交修改密码表单
const submitForm2 = (formEl: FormInstance | undefined) => {
    if (!formEl) return
    formEl.validate(async (valid) => {
        if (valid) {
            await submit2()
        }
    })
}

const priview_avatar = (e: any) => {
    const reader = new FileReader();
    const avatar = e.target.files[0]
    reader.onload = function (e) {
        user_info_ruleForm.avatar_url = e.target?.result as string
    };
    reader.readAsDataURL(avatar)
}

// 提交用户修改个人信息
const submit = async () => {
    const formData = new FormData()
    formData.append('avatar', avatar_node.value.files[0])
    formData.append('user_name', user_info_ruleForm.user_name)
    formData.append('email', user_info_ruleForm.email)
    formData.append('age', user_info_ruleForm.age)
    formData.append('gender', user_info_ruleForm.gender)
    try {
        const res = await use_update_user_info(Number(user_info_ruleForm.user_id), formData)
        if (res.code == 200) {
            ElNotification({
                
                message: '修改成功',
                type: 'success',
                duration: 1000
            })
            store.commit('set_user_info', { ...user_info_ruleForm })
        }
    } catch (error) {
        ElNotification({
            title: 'Error',
            message: error as string,
            type: 'error',
            duration: 1000
        })
    }
}

const submit2 = async () => {
    try {
        const res = await use_update_password(Number(user_info_ruleForm.user_id), `old_password=${password_ruleForm.old_password}&new_password=${password_ruleForm.new_password}`)
        if (res.code == 200) {
            ElNotification({
                
                message: '修改成功',
                type: 'success',
                duration: 1000
            })
        }
    } catch (error) {
        ElNotification({
            title: 'Error',
            message: error as string,
            type: 'error',
            duration: 1000
        })
    }
}
</script>

<style scoped>
#Setting {
    width: 100%;
    height: 100vh;
 
}

.el-container {
    width: 100%;
    height: 100%; 
}

#Setting .panel {  
    width: 600px;
    min-height: 400px;
}

#Setting .main {
    width: 100%;
    height: 100%;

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
}
.password_ruleForm{
    padding: 100px 20px;
}
.password_ruleForm .el-button{
    margin: 0 auto;
}
.demo-user_info_ruleForm .el-button{
    margin: 0 auto;
}
</style>
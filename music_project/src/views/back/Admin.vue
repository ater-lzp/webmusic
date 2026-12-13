<!--
 * @Author: zyl
 * @Date: 2024-05-30 08:40:22
 * @LastEditors: zyllin 1210928465@qq.com
 * @LastEditTime: 2024-06-14 20:50:13
 * @FilePath: \final-project_2024\2024上半学期期末项目\项目源码\music_project\src\views\Login.vue
-->
<template>
    <div id="login">
        <el-card style="width: 600px" shadow="always">
            <template #header>
                <div class="card-header">
                    <h1>悦音阁-后台</h1>
                </div>
            </template>
            <el-form ref="ruleFormRef" style="max-width: 600px" :model="ruleForm" status-icon :rules="rules"
                label-width="auto" class="demo-ruleForm" label-position="top">
                <el-form-item label="用户名" prop="user_name">
                    <el-input v-model="ruleForm.user_name" placeholder="请输入用户id/用户名" />
                </el-form-item>
                <el-form-item label="密码" prop="password">
                    <el-input v-model="ruleForm.password" type="password" autocomplete="off" show-password
                        placeholder="请输入密码" />
                </el-form-item>
                <el-checkbox v-model="checked" label="七天免密登录" size="large" />
                <el-form-item class="btn">
                    <el-button type="primary" @click="submitForm(ruleFormRef)">
                        登录
                    </el-button>
                    <el-button @click="resetForm(ruleFormRef)">重置</el-button>
                </el-form-item>
            </el-form>
        </el-card>
    </div>
</template>

<script setup lang="ts">
import { Ref, ref, reactive, onMounted } from 'vue'
import { ElNotification } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import { use_do_login } from "../../ts/back/login";
import { use_destroy } from "../../ts/aplayer";
import { useRouter } from "vue-router";
const router = useRouter()
const checked: Ref<boolean> = ref(false)
const ruleFormRef = ref<FormInstance>()

onMounted(() => {
    use_destroy()
})

//检查用户名
const check_user_name = (_rule: any, value: any, callback: any) => {
    if (value === '') {
        return callback(new Error('请输入用户id/用户名/邮箱'))
    } else {
        callback()
    }
}
//检查密码
const validatePass = (_rule: any, value: any, callback: any) => {
    if (value === '') {
        callback(new Error('请输入密码'))
    } else {
        callback()
    }
}

//表单数据
const ruleForm = reactive({
    password: '',
    user_name: '',
})

const rules = reactive<FormRules<typeof ruleForm>>({
    user_name: [{ validator: check_user_name, trigger: 'blur' }],
    password: [{ validator: validatePass, trigger: 'blur' }]
})

const submitForm = (formEl: FormInstance | undefined) => {
    if (!formEl) return
    formEl.validate(async (valid) => {
        if (valid) {
            // 登录
            try {
                const { user_name, password } = ruleForm
                const res = await use_do_login(user_name, password)
                if (res.code == 200) {
                    // 登录成功后保存token以及user_id
                    window.localStorage.setItem('admin_id', String(res.user_id))
                    window.localStorage.setItem('admin_checked', String(checked.value))
                    checked.value ? window.localStorage.setItem('admin_token', res.token as string) : window.sessionStorage.setItem('admin_token', res.token as string)
                    ElNotification({
                        message: res.message,
                        type: 'success',
                        duration: 1000
                    })
                    router.push('/admin_home')
                }
            } catch (error: any) {
                // 登录失败
                ElNotification({
                    title: 'Warning',
                    message: error.message,
                    type: 'warning',
                    duration: 1000
                })
            }
        }
    })
}
const resetForm = (formEl: FormInstance | undefined) => {
    if (!formEl) return
    formEl.resetFields()
}
</script>

<style scoped>
#login {
    width: 100%;
    height: 95vh;
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 0;
    padding: 0;
}

.card-header {
    display: flex;
    justify-content: space-between;
    align-items: center
}

.card-header>h1 {
    margin: 0;
}

.btn {
    padding-left: 40%;
}
</style>
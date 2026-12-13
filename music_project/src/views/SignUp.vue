<template>
  <div id="sign_up">
    <el-card style="width: 600px" shadow="always">
      <template #header>
        <div class="card-header">
          <span class="hover-underline active_color" @click="use_to_home(router)">首页</span>
          <h1>注册</h1>
          <span class="hover-underline active_color" @click="use_to_login(router)">登录</span>
        </div>
      </template>
      <el-form ref="ruleFormRef" style="max-width: 600px;min-width: 300px" :model="ruleForm" status-icon :rules="rules"
        label-width="auto" class="demo-ruleForm" label-position="top">
        <el-form-item label="用户名" prop="user_name">
          <el-input v-model="ruleForm.user_name" placeholder="输入用户名" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="ruleForm.password" type="password" show-password autocomplete="off" placeholder="输入密码" />
        </el-form-item>

        <el-form-item label="确认密码" prop="confirm_password">
          <el-input v-model="ruleForm.confirm_password" type="password" show-password autocomplete="off"
            placeholder="再次输入密码" />
        </el-form-item>
        <el-form-item label="验证码" prop="code">
          <div class="code_box">
            <el-input v-model="ruleForm.code" type="text" autocomplete="off" class="input_code" placeholder="输入验证码" />
            <div class="code_bg shadow"
              :style="{ 'background-image': `url(${code_image_url})`, 'background-size': 'cover' }"
              @click="get_verify_code">
            </div>
          </div>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="submitForm(ruleFormRef)">
            注册
          </el-button>
          <el-button @click="resetForm(ruleFormRef)">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive, onMounted } from "vue";
import { use_get_code_image, use_to_home, use_to_login, use_do_signup } from "../ts/sign_up";
import { useRouter } from "vue-router";
const router = useRouter()
const code_image_url = ref('')
const code = ref('')
onMounted(async () => {
  await get_verify_code()
})

/**
 *  获取验证码以及验证码图片链接
 */
const get_verify_code = async () => {
  try {
    const { verifyCode, verifyCodeImgUrl } = await use_get_code_image()
    code_image_url.value = verifyCodeImgUrl
    code.value = verifyCode
  } catch (error) { console.log(error); }
}


// element-puls
import { ElNotification } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'

const ruleFormRef = ref<FormInstance>()

// 验证用户名
const check_user_name = (_rule: any, value: any, callback: any) => {
  if (!value)
    return callback(new Error('请输入用户名'))
  const RegExp = /^[a-zA-Z0-9@_]{5,20}$/
  if (RegExp.test(value)) {
    callback()
  } else callback(new Error("用户只能包含大小写字母/下划线/数字/@，长度为5-20位"))
}

// 验证密码
const validatePass = (_rule: any, value: any, callback: any) => {
  if (value === '') {
    callback(new Error('请输入密码'))
  } else {
    // 正则规则
    const RegExp = /^(?![0-9]+$)(?![a-zA-Z]+$)[0-9A-Za-z]{6,20}$/
    if (RegExp.test(value))
      callback()
    else callback(new Error("密码有且只能包含大小写字母、数字，长度为6-20位"))
  }
}

// 验证确认密码
const validatePass2 = (_rule: any, value: any, callback: any) => {
  if (value === '') {
    callback(new Error('请再次输入密码'))
  } else if (value !== ruleForm.password) {
    callback(new Error("二次输入密码不同"))
  } else {
    callback()
  }
}
// 验证图片验证码
const check_code = (_rule: any, value: any, callback: any) => {
  if (value === '') {
    callback(new Error('请输入验证码'))
  } else if (value !== code.value) {
    callback(new Error("验证码错误"))
  } else {
    callback()
  }
}

// 表单数据
const ruleForm = reactive({
  user_name: '',
  password: '',
  confirm_password: '',
  code: ''
})

const rules = reactive<FormRules<typeof ruleForm>>({
  password: [{ validator: validatePass, trigger: 'blur' }],
  confirm_password: [{ validator: validatePass2, trigger: 'blur' }],
  user_name: [{ validator: check_user_name, trigger: 'blur' }],
  code: [{ validator: check_code, trigger: 'blur' }]
})

const submitForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.validate(async (valid) => {
    if (valid) {
      // 注册
      try {
        const { user_name, password } = ruleForm
        const res = await use_do_signup(user_name, password)
        if (res.code == 200) {
          // 注册成功
          ElNotification({
            
            message: '注册成功',
            type: 'success',
            duration: 1000
          })
          use_to_login(router)
        }
      } catch (error: any) {
        // 注册失败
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
#sign_up {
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

.code_box {
  width: 100%;
  display: flex;
}

.code_box>.code_bg {
  user-select: none;
  min-width: 108px;
  border: solid 1px #dcdfe6;
  border-radius: 4px;
}

.shadow:hover {
  box-shadow: 0 0 1px 1px #dcdfe6;
}
</style>
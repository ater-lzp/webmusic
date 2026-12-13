/*
 * @Author: zyl
 * @Date: 2024-06-14 18:27:03
 * @LastEditors: zyllin 1210928465@qq.com
 * @LastEditTime: 2024-06-14 19:31:38
 * @FilePath: \final-project_2024\2024上半学期期末项目\项目源码\music_project\src\ts\login.ts
 */
import { request, Response } from './request'

import { host, port } from "../../public/config.json";


//跳转首页
export const use_to_home = (router: any) => {
    router.push('/home')
}

//跳转登录页
export const use_to_signup = (router: any) => {
    router.push('/signup')
}

/**
 * 登录
 * @param password 密码
 * @param user_id 用户id 可选
 * @param user_name 用户名 可选
 * @param email 邮箱 可选
 * @returns 
 */
export const use_do_login = (user: string, password: string): Promise<Response> => {
    return new Promise<Response>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/user/login`,
            method: 'post',
            body: `user_id=${user}&user_name=${user}&email=${user}&password=${password}`
        })
            .then(res => resolve(res))
            .catch(err => reject(err))
    })
}

/**
 * 验证是否已登录
 * @param user_id 
 * @returns 
 */
export const use_verify_login = (user_id: number) => {
    return new Promise<Response>((resolve, reject) => {
        request({ url: `http://${host}:${port}/front/user/info?user_id=${user_id}&role=user`, method: 'get' })
            .then(res => resolve(res))
            .catch(err => {reject(err.message);})
    })
}


/**
 * 检查登录状态
 * @param store 
 * @returns 
 */
export const use_is_login = async (store: any, cb: Function) => {
    const local_token = window.localStorage.getItem('token')
    const session_token = window.sessionStorage.getItem('token')
    const user_id = Number(window.localStorage.getItem('user_id'))
    switch (window.localStorage.getItem('checked')) {
        case 'true':  //确认七天免密登录
            if (local_token && local_token != '') {
                // 验证localStorage中的token
                try {
                    const res = await use_verify_login(user_id)
                    if (res.code == 200) {
                        store.commit('set_user_id', user_id)
                        store.commit('set_user_info', res.data)
                        store.commit('set_is_login', true)
                        store.commit('set_token', local_token)
                        cb(true)
                    }
                } catch (error) {
                    clear(store)
                    console.log(error);
                    cb(false)
                }
            }
            break;
        case 'false':
            if (session_token && session_token != '') {
                try {
                    const res = await use_verify_login(user_id)
                    if (res.code == 200) {
                        store.commit('set_user_id', user_id)
                        store.commit('set_user_info', res.data)
                        store.commit('set_is_login', true)
                        store.commit('set_token', session_token)
                        cb(true)
                    }
                } catch (error) {
                    clear(store)
                    console.log(error);
                    cb(false)
                }
            }
            break;
    }
}
/**
 * 退出登录
 * @param store 
 */
export const use_quit_login = (store: any) => {
    clear(store)
}
function clear(store: any) {
    window.localStorage.setItem('token', '')
    window.sessionStorage.setItem('token', '')
    window.localStorage.setItem('user_id', '')
    store.commit('set_user_id', 0)
    store.commit('set_user_info', null)
    store.commit('set_is_login', false)
    store.commit('set_token', null)
}
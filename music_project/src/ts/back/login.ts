/**
 * @Author: ater
 * @Date: 2024/6/22 17:25:53
 * @LastEditors: ater
 * @LastEditTime: 2024/6/22 17:25:53
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
import type { Response } from "../request";
import axios from "axios";
import router from "../../routes/index";
import { host, port } from "../../../public/config.json";

axios.interceptors.request.use(config => {
    const RegExp = /\/back\//
    if (!RegExp.test(config.url as string))
        return config
    const admin_checked = localStorage.getItem("admin_checked")
    switch (admin_checked) {
        case 'true':
            config.headers.Authorization = localStorage.getItem('admin_token')
            break;
        case 'false':
            config.headers.Authorization = sessionStorage.getItem('admin_token')
            break;
    }
    return config
})

axios.interceptors.response.use(res => {
    return res.data
}, err => {
    return Promise.reject(err.response.data)
})


export const use_is_login = (admin_id: number) => {
    return new Promise<Response>((resolve, reject) => {
        axios.get(`http://${host}:${port}/back/admin/admin_info?user_id=${admin_id}&role=admin`)
            .then(res => {
                resolve((res as unknown) as Response)
            })
            .catch(err => {
                reject(err)
                router.push('/admin')
            })
    })
}

export const use_do_login = (user_name: string, password: string) => {
    return new Promise<Response>((resolve, reject) => {
        if (user_name != 'admin' || password != '123456')
            reject({ code: 401, message: "账号或者密码错误" })
        axios.post(`http://${host}:${port}/back/admin/login`, `user_name=${user_name}&user_id=${user_name}&password=${password}`)
            .then(res => resolve((res as unknown) as Response))
            .catch(err => reject(err))
    })
}

export default axios
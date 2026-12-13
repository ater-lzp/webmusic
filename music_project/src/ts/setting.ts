/**
 * @Author: ater
 * @Date: 2024/6/15 11:41:49
 * @LastEditors: ater
 * @LastEditTime: 2024/6/15 11:41:49
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
import { request, Response } from "./request";
import { host,port } from "../../public/config.json";
/**
 * 跳转至个人设置
 * @param user_id 
 * @param router 
 */
export const use_to_setting = (user_id: number, router: any) => {
    router.push({ path: '/setting', query: { user_id } })
}

export const use_update_user_info = (user_id: number, formData: any) => {
    return new Promise<Response>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/user/update_info?user_id=${user_id}`,
            method: 'put',
            headers: {  'content-type': 'multipart/form-data' },
            body: formData
        })
            .then(res => resolve(res))
            .catch(err => reject(err.message))
    })
}

export const use_update_password = (user_id: number, body: any) => {
    return new Promise<Response>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/user/update_password?user_id=${user_id}`,
            method: 'put',
            headers: { 'content-type': 'application/x-www-form-urlencoded' },
            body
        })
            .then(res => resolve(res))
            .catch(err => reject(err.message))
    })
}
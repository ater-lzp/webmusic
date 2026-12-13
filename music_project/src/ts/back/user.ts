/**
 * @Author: ater
 * @Date: 2024/6/23 00:42:52
 * @LastEditors: ater
 * @LastEditTime: 2024/6/23 00:42:52
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
import axios from "./login";
import { Response } from "../request";
import { host, port } from "../../../public/config.json";

export const use_user_list = (current: number, limit: number) => {
    return new Promise<Response>((resolve, reject) => {
        axios.get(`http://${host}:${port}/back/user/userinfo?current=${current}&limit=${limit}`)
            .then(res => resolve((res as unknown) as Response))
            .catch(err => reject(err))
    })
}
export const use_total = () => {
    return new Promise<number>((resolve, reject) => {
        axios.get(`http://${host}:${port}/back/user/total`)
            .then(res => resolve((res as unknown as Response).data?.total as number))
            .catch(err => reject(err.message))
    })
}

/**
 * 禁用用户
 * @param user_id 
 * @returns 
 */
export const use_disable = (user_id: number) => {
    return new Promise<Response>((resolve, reject) => {
        axios.post(`http://${host}:${port}/back/user/disabled?user_id=${user_id}`)
            .then(res => resolve(res as unknown as Response))
            .catch(err => reject(err.message))
    })
}
/**
 * 取消禁用
 * @param user_id 
 * @returns 
 */
export const use_not_disable = (user_id: number) => {
    return new Promise<Response>((resolve, reject) => {
        axios.post(`http://${host}:${port}/back/user/rm_disabled?user_id=${user_id}`)
            .then(res => resolve(res as unknown as Response))
            .catch(err => reject(err.message))
    })
}

// 获取各性别、年龄段、状态的人数

export const use_get_type_total = (type: 'gender' | 'age' | 'state') => {
    return new Promise<any>((resolve, reject) => {
        axios.get(`http://${host}:${port}/back/user/type_total?type=${type}`)
            .then(res => resolve(res.data.totals))
            .catch(err => reject(err.message))
    })
}
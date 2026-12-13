/**
 * @Author: ater
 * @Date: 2024/5/29 17:26:13
 * @LastEditors: ater
 * @LastEditTime: 2024/5/29 17:26:13
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
import { request, singer, category } from "../request";
import { host,port } from "../../../public/config.json";
/**
 * 获取歌手分类
 * @returns 歌手分类列表
 */
export const get_categories = (): Promise<category[]> => {
    return new Promise<category[]>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/singer/categories`,
            method: 'get'
        })
            .then(res => { resolve(res.data?.categories as category[]) })
            .catch(err => { reject(err.message) })
    })
}
/**
 * 获取歌手列表
 * @param category_id 歌手分类id
 * @param current 当前页
 * @param limit 限制
 * @returns 歌手列表
 */
export const get_singers = (category_id: number, current: number, limit: number): Promise<singer[]> => {
    return new Promise<singer[]>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/singer/singer_list?category_id=${category_id}&current=${current}&limit=${limit}`,
            method: 'get'
        })
            .then(res => { resolve(res.data?.singers as singer[]) })
            .catch(err => { reject(err.message) })
    })
}
/**
 * 根据分类id获取歌手总数
 * @param category_id 歌手分类id
 * @returns 歌手总数
 */
export const get_total = (category_id: number): Promise<number> => {
    return new Promise<number>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/singer/total?category_id=${category_id}`,
            method: 'get'
        })
            .then(res => { resolve(res.data?.total as number) })
            .catch(err => { reject(err.message) })
    })
}


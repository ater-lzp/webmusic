/**
 * @Author: ater
 * @Date: 2024/5/29 14:37:21
 * @LastEditors: ater
 * @LastEditTime: 2024/5/29 14:37:21
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
import { category, request, requset_obj, playlist, music } from "../request";
import { host,port } from "../../../public/config.json";

// 请求配置
// 请求歌单分类列表
const categories_obj: requset_obj = {
    url: `http://${host}:${port}/front/playlist/categories`,
    method: 'get'
}
// 请求方法


/**
 * 获取分类
 * @returns 分类列表
 */
export const get_categories = (): Promise<category[]> => {
    return new Promise<category[]>((resolve, reject) => {
        request(categories_obj)
            .then(res => {
                resolve(res.data?.categories as category[])
            })
            .catch(err => { reject(err.message) })
    })
}

/**
 * 根据歌单分类id获取歌单列表
 * @param category_id 歌单分类id
 * @param current 当前页
 * @param limit 限制
 * @returns 歌单列表
 */
export const get_playlist = (category_id: number, current: number, limit: number): Promise<playlist[]> => {
    return new Promise<playlist[]>((resolve, reject) => {
        request({ url: `http://${host}:${port}/front/playlist/playlist_list?category_id=${category_id}&current=${current}&limit=${limit}`, method: 'get' })
            .then(res => {
                resolve(res.data?.playlists as playlist[])
            })
            .catch(err => { reject(err.message) })
    })
}


/**
 * 根据分类id获取歌单总数
 * @param category_id 分类id
 * @returns 歌单总数
 */
export const get_total = (category_id: number): Promise<number> => {
    return new Promise<number>((resolve, reject) => {
        request({ url: `http://${host}:${port}/front/playlist/total?category_id=${category_id}`, method: 'get' })
            .then(res => {
                resolve(res.data?.total as number)
            })
            .catch(err => { reject(err.message) })
    })
}

/**
 * 根据歌单id获取歌单详情列表
 * @param playlist_id 歌单id
 * @returns 歌单列表
 */
export const get_playlist_detail = (playlist_id: number): Promise<playlist_detail> => {
    return new Promise<playlist_detail>((resolve, reject) => {
        request({ url: `http://${host}:${port}/front/playlist/info?playlist_id=${playlist_id}`, method: 'get' })
            .then(res => {
                resolve(res.data as playlist_detail)
            })
            .catch(err => { reject(err.message) })
    })
}


/**
 * 根据歌单id获取音乐列表
 * @param playlist_id 歌单id
 * @params current 当前页面
 * @params limit 限制数量
 * @returns 歌单列表
 */
export const get_playlist_detail_music = (playlist_id: number, current: number, limit: number): Promise<music[]> => {
    return new Promise<music[]>((resolve, reject) => {
        request({ url: `http://${host}:${port}/front/music/playlist_id?playlist_id=${playlist_id}&current=${current}&limit=${limit}`, method: 'get' })
            .then(res => {
                resolve(res.data?.musics as music[])
            })
            .catch(err => { reject(err.message) })
    })
}

/**
 * 歌单详情的接口
 */
export interface playlist_detail {
    category_id: number,
    collect_count: number,
    cover_url: string,
    create_time: number,
    desc: string,
    like_count: number,
    playlist_id: number,
    playlist_name: string,
    user_id?: number
}



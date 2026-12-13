/**
 * @Author: ater
 * @Date: 2024/5/27 19:23:55
 * @LastEditors: ater
 * @LastEditTime: 2024/5/29 14:17:51
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
import { reactive } from "vue";
import { request, requset_obj, music, mv, album, playlist } from "../request.ts";
import { host,port } from "../../../public/config.json";
import { Home_datalist } from "./home_datalist_interface.ts";

/**
 * 首页数据类表
 */
export const datalist: Home_datalist = reactive({
    swipers: {
        current: 1,
        limit: 20,
        list: []
    },
    hot_mv: {
        current: 1,
        limit: 24,
        list: []
    },
    hot_playlist: {
        current: 1,
        limit: 30,
        list: []
    },
    new_music: {
        current: 1,
        limit: 36,
        list: []
    },
    hot_list: {
        current: 1,
        limit: 20,
        list: []
    },
    new_list: {
        current: 1,
        limit: 20,
        list: []
    },
    improve_list: {
        current: 1,
        limit: 20,
        list: []
    }
})
const { swipers, hot_mv, hot_list, new_list, hot_playlist, new_music, improve_list } = datalist
/**
 * 获取轮播推荐专辑
 * @param current 当前页
 * @param limit 限制
 * @returns 推荐专辑列表
 */
export function request_swipers(current: number, limit: number): Promise<album[]> {
    return new Promise<album[]>((resolve, reject) => {
        const get_swipers: requset_obj = reactive({
            url: `http://${host}:${port}/front/home/album_list?current=${current}&limit=${limit}`,
            method: "get"
        })
        request(get_swipers)
            .then(res => {
                resolve(res.data?.albums as album[])
            })
            .catch(err => { reject(err.message); })
    })
}

/**
 * 获取新歌推荐
 * @param current 当前页 
 * @param limit 限制
 * @returns 歌曲列表
 */
export function request_new_music(current: number, limit: number): Promise<music[]> {
    return new Promise<music[]>((resolve, reject) => {
        const get_new_music: requset_obj = reactive({
            url: `http://${host}:${port}/front/home/new_music?current=${current}&limit=${limit}`,
            method: "get"
        })
        request(get_new_music)
            .then(res => {
                resolve(res.data?.musics as music[])
            })
            .catch(err => { reject(err.message); })
    })
}

/**
 * 获取热门歌单
 * @param current 当前页 
 * @param limit 限制
 * @returns 歌单列表
 */
export function request_hot_playlist(current: number, limit: number): Promise<playlist[]> {
    return new Promise<playlist[]>((resolve, reject) => {
        const get_hot_playlist: requset_obj = reactive({
            url: `http://${host}:${port}/front/home/hot_playlist?current=${current}&limit=${limit}`,
            method: 'get'
        })
        request(get_hot_playlist)
            .then(res => {
                resolve(res.data?.playlists as playlist[])
            })
            .catch(err => { reject(err.message) })
    })
}

/**
 * 获取热门mv
 * @param current 当前页 
 * @param limit 限制
 * @returns mv列表
 */
export function request_hot_mv(current: number, limit: number): Promise<mv[]> {
    return new Promise<mv[]>((resolve, reject) => {
        const get_hot_mv: requset_obj = reactive({
            url: `http://${host}:${port}/front/home/mv_list?current=${current}&limit=${limit}`,
            method: 'get'
        })
        request(get_hot_mv)
            .then(res => {
                resolve(res.data?.mvs as mv[])
            })
            .catch(err => { reject(err.message); })
    })
}

/**
 * 获取热门歌曲排行
 * @param current 当前页
 * @param limit 限制
 * @returns 歌曲列表
 */
export function request_hot_list(current: number, limit: number): Promise<music[]> {
    return new Promise<music[]>((resolve, reject) => {
        const get_hot_list: requset_obj = reactive({
            url: `http://${host}:${port}/front/home/hot_list?current=${current}&limit=${limit}`,
            method: 'get'
        })
        request(get_hot_list)
            .then(res => {
                resolve(res.data?.musics as music[])
            })
            .catch(err => { reject(err.message); })
    })
}

/**
 * 获取热门新歌排行
 * @param current 当前页
 * @param limit 限制
 * @returns 歌曲列表
 */
export function request_new_list(current: number, limit: number): Promise<music[]> {
    return new Promise<music[]>((resolve, reject) => {
        const get_new_list: requset_obj = reactive({
            url: `http://${host}:${port}/front/home/new_list?current=${current}&limit=${limit}`,
            method: 'get'
        })
        request(get_new_list)
            .then(res => {
                resolve(res.data?.musics as music[])
            })
            .catch(err => { reject(err.message); })
    })
}

/**
 * 获取飙升排行
 * @param current 当前页 
 * @param limit 限制
 * @returns 歌曲列表
 */
export function request_improve_list(current: number, limit: number): Promise<music[]> {
    return new Promise<music[]>((resolve, reject) => {
        const get_improve_list: requset_obj = reactive({
            url: `http://${host}:${port}/front/home/improve_list?current=${current}&limit=${limit}`,
            method: 'get'
        })
        request(get_improve_list)
            .then(res => {
                resolve(res.data?.musics as music[])
            })
            .catch(err => { reject(err.message); })
    })
}

/**
 * 根据歌曲id获取歌曲链接
 * @param music_id 歌曲id
 * @returns 歌曲链接
 */
export function use_music_url(music_id: number): Promise<string> {
    return new Promise<string>((resolve, reject) => {
        request({ url: `http://${host}:${port}/front/music/music_url?music_id=${music_id}`, method: 'get' })
            .then(res => { resolve(res.data?.url as string) })
            .catch(err => { reject(err.message) })
    })
}

/**
 * 根据歌曲id获取歌词链接
 * @param music_id 歌曲id
 * @returns 歌词链接
 */
export function use_music_lyric(music_id: number): Promise<string> {
    return new Promise<string>((resolve, reject) => {
        request({ url: `http://${host}:${port}/front/music/lyrics_url?music_id=${music_id}`, method: 'get' })
            .then(res => { resolve(res.data?.url as string) })
            .catch(err => { reject(err.message) })
    })
}

/**
 * 进入home时请求资源
 */
export async function get_datalist(cb: Function): Promise<void> {
    try {
        datalist.swipers.list = await request_swipers(swipers.current, swipers.limit)
    } catch (error) {
        console.log(error);
    }
    try {
        datalist.new_music.list = await request_new_music(new_music.current, new_music.limit)
    } catch (error) {
        console.log(error);
    }
    try {
        datalist.hot_playlist.list = await request_hot_playlist(hot_playlist.current, hot_playlist.limit)
    } catch (error) {
        console.log(error);
    }
    try {
        datalist.hot_mv.list = await request_hot_mv(hot_mv.current, hot_mv.limit)
    } catch (error) {
        console.log(error);
    }
    try {
        datalist.hot_list.list = await request_hot_list(hot_list.current, hot_list.limit)
    } catch (error) {
        console.log(error);
    }
    try {
        datalist.new_list.list = await request_new_list(new_list.current, new_list.limit)
    } catch (error) {
        console.log(error);
    }
    try {
        datalist.improve_list.list = await request_improve_list(improve_list.current, improve_list.limit)
    } catch (error) {
        console.log(error);
    }
    cb()
}



/**
 * @Author: ater
 * @Date: 2024/5/26 23:12:51
 * @LastEditors: ater
 * @LastEditTime: 2024/5/29 14:17:35
 * Description: 发送请求的方法
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
import axios from "axios";
import router from "../routes/index";
import { ElNotification } from 'element-plus'

/**
 * 专辑接口
 */
export interface album {
    "album_id": number,
    "album_name": string,
    "cover_url": string,
    "date": number,
    "singer_id": number,
    "singer_name": string
}
/**
 * 音乐接口
 */
export interface music {
    "music_id": number,
    "music_name": string,
    "length": number,
    "album_id": number,
    "album_name": string,
    "img_url": string,
    "play_count": number,
    "click_count": number,
    "public_time": number,
    "size": number,
    "singers"?: singer[],
    "singer_id"?: number,
    "singer_name"?: string,
     "url":string,
     "lyrics_url":string
}
/**
 * 歌手接口
 */
export interface singer {
    "singer_id": number,
    "singer_name": string,
    "avatar_url"?: string
}
/**
 * 歌单接口
 */
export interface playlist {
    "playlist_id": number,
    "playlist_name": string,
    "user_id": number,
    "create_time": number,
    "cover_url": string,
    "collect_count": number
}
/**
 * mv接口
 */
export interface mv {
    "mv_id": number,
    "mv_name": string,
    "play_count": number,
    "click_count": number,
    "public_time": number,
    "cover_url": string,
    "length": number,
    "size": number,
    "singers": singer[]
}
/**
 * 分类接口
 */
export interface category {
    "category_id": number,
    "category_name": string
}
/**
 * 评论接口
 */
export interface comment {
    "comment_id": number,
    "user_id": number,
    "user_name": string,
    "avatar_url": string,
    "music_id"?: number,
    "mv_id"?: number,
    "content": string,
    "comment_time": number,
    "like_count": number,
    "is_liked": number
}
/**
 * 用户接口
 */
export interface user {
    user_id: number,
    user_name: string,
    email?: string,
    age?: number,
    avatar_url?: string,
    gender?: "男" | "女"
}
/**
 * 请求返回响应接口
 */
export interface Response {
    code: number,
    data?: {
        users?: user[],
        albums?: album[],
        musics?: music[],
        playlists?: playlist[],
        categories?: category[],
        mvs?: mv[],
        comments?: comment[],
        singers?: singer[],
        user_id?: number,
        user_name?: string,
        email?: string,
        avatar_url?: string,
        age?: number,
        gender?: "男" | "女",
        url?: string,
        singer_id?: number,
        singer_name?: string,
        desc?: string,
        follow_count?: number,
        mv_url?: string,
        playlist_id?: number,
        playlist_name?: string,
        create_time?: number,
        cover_url?: string,
        category_id?: number,
        collect_count?: number,
        reg_time: number
        like_count?: number,
        total?: number,
        mv?: mv,
        music?: music,
        album?: album,
        is_collect?: boolean,
        filename?: string,

    }
    message: string,
    token?: string,
    user_id?: number
}

/**
 * 请求配置项接口
 */
export interface requset_obj {
    url: string,
    headers?: {
        'content-type'?: 'application/json' | 'text/plain' | 'multipart/form-data' | 'application/x-www-form-urlencoded',
        'Authorization'?: string
    },
    method: 'get' | 'post' | 'put' | 'delete',
    body?: string | Record<string, any>
}


// 拦截器

// 请求拦截器
axios.interceptors.request.use((config) => {
    const RegExp = /\/front\//
    if (!RegExp.test(config.url as string))
        return config
    const checked = localStorage.getItem('checked')
    let token: string | null = null
    if (checked) {
        switch (checked) {
            case 'true':
                token = localStorage.getItem('token')
                break;
            case 'false':
                token = sessionStorage.getItem('token')
                break;
        }
        if (token)
            config.headers.Authorization = token
    }
    return config
})

// 响应拦截器
axios.interceptors.response.use(res => {
    return res
},
    err => {
        const code = err.response.status
        if (code < 500) {
            if (code === 401) {
                ElNotification({
                    title: 'Warning',
                    message: '未登录',
                    type: 'warning',
                    duration: 1000
                })
                router.push('/')
            }
        }
        return Promise.reject(err.response.data)
    }
)

/**
 * 发请求请
 * @param options 请求配置项
 * @returns 响应内容 
 */
export function request(options: requset_obj): Promise<Response> {
    return new Promise<Response>((resolve, reject) => {
        const { url, headers, method, body } = options
        axios({ url, headers, method, data: body })
            .then(res => { resolve(res.data) })
            .catch(err => reject(err))
    })
}

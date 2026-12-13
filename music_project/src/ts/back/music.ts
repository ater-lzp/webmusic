/**
 * @Author: ater
 * @Date: 2024/6/23 12:56:49
 * @LastEditors: ater
 * @LastEditTime: 2024/6/23 12:56:49
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
import type { Response } from "../request";
import axios from "./login";
import { host, port, file_host, file_port } from "../../../public/config.json";

export const use_music_list = (current: number, limit: number) => {
    return new Promise<Response>((resolve, reject) => {
        axios.get(`http://${host}:${port}/back/music/list?current=${current}&limit=${limit}`)
            .then(res => resolve(res as unknown as Response))
            .catch(err => reject(err.message))
    })
}

export const use_total = () => {
    return new Promise<number>((resolve, reject) => {
        axios.get(`http://${host}:${port}/back/music/total`)
            .then(res => resolve((res as unknown as Response).data?.total as number))
            .catch(err => reject(err.message))
    })
}

export const use_mv_total = () => {
    return new Promise<number>((resolve, reject) => {
        axios.get(`http://${host}:${port}/back/music/mv_total`)
            .then(res => resolve((res as unknown as Response).data?.total as number))
            .catch(err => reject(err.message))
    })
}
/**
 * 删除音乐
 * @param music_id 
 * @returns 
 */
export const use_rm_music = (music_id: number) => {
    return new Promise<Response>((resolve, reject) => {
        axios.delete(`http://${host}:${port}/back/music/del?music_id=${music_id}`)
            .then(res => resolve(res as unknown as Response))
            .catch(err => reject(err.message))
    })
}

// 编辑音乐
export const use_edit_music = (data: any) => {
    return new Promise<Response>((resolve, reject) => {
        axios({
            url: `http://${host}:${port}/back/music/update`,
            method: 'post',
            data,
            headers: { "Content-Type": "application/json" }
        })
            .then(res => resolve(res as unknown as Response))
            .catch(err => reject(err.message))
    })
}

// 上传音乐
export const use_submit_music = (data: any) => {
    return new Promise<Response>((resolve, reject) => {
        axios({
            url: `http://${host}:${port}/back/music/upload`,
            method: 'post',
            headers: { "Content-Type": "application/json" },
            data
        })
            .then(res => resolve(res as unknown as Response))
            .catch(err => reject(err.message))
    })
}


// 所有专辑

export const use_albums = () => {
    return new Promise<any[]>((resolve, reject) => {
        axios.get(`http://${host}:${port}/back/music/albums`)
            .then(res => resolve(res.data.albums))
            .catch(err => reject(err.message))
    })
}

// 所有歌手

export const use_singers = () => {
    return new Promise<any[]>((resolve, reject) => {
        axios.get(`http://${host}:${port}/back/music/singers`)
            .then(res => resolve(res.data.singers))
            .catch(err => reject(err.message))
    })
}

//文件服务器接口
// 上传歌曲
export const use_upload_music = (fromData: any) => {
    return new Promise<Response>((resolve, reject) => {
        axios({
            url: `http://${file_host}:${file_port}/upload/music`,
            method: 'post',
            headers: { "Content-Type": 'multipart/form-data' },
            data: fromData
        })
            .then(res => resolve(res as unknown as Response))
            .catch(err => reject(err.message))
    })
}

// 上传歌词
export const use_upload_lyric = (fromData: any) => {
    return new Promise<Response>((resolve, reject) => {
        axios({
            url: `http://${file_host}:${file_port}/upload/lyric`,
            method: 'post',
            headers: { "Content-Type": 'multipart/form-data' },
            data: fromData
        })
            .then(res => resolve(res as unknown as Response))
            .catch(err => reject(err.message))
    })
}
// 上传图片
export const use_upload_image = (fromData: any) => {
    return new Promise<Response>((resolve, reject) => {
        axios({
            url: `http://${file_host}:${file_port}/upload/image`,
            method: 'post',
            headers: { "Content-Type": 'multipart/form-data' },
            data: fromData
        })
            .then(res => resolve(res as unknown as Response))
            .catch(err => reject(err.message))
    })
}

// 删除文件
export const use_rm_file = (file_name: string, type: 'music' | 'lyric' | 'image') => {
    return new Promise<Response>((resolve, reject) => {
        axios({
            url: `http://${file_host}:${file_port}/file?file_name=${file_name}&type=${type}`,
            method: 'delete',
        })
            .then(res => resolve(res as unknown as Response))
            .catch(err => reject(err.message))
    })
}
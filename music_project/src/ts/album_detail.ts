/**
 * @Author: ater
 * @Date: 2024/6/13 10:05:50
 * @LastEditors: ater
 * @LastEditTime: 2024/6/13 10:05:50
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */

import { request, album, music } from "../ts/request";
import { host,port } from "../../public/config.json";
export const use_to_album_detail = (album_id: number, router: any) => {
    router.push({ path: '/home/album_detail', query: { album_id } })
}

export const use_get_album_info = (album_id: number) => {
    return new Promise<album>((resolve, reject) => {
        request({ url: `http://${host}:${port}/front/album/album_info?album_id=${album_id}`, method: 'get' })
            .then(res => resolve(res.data?.album as album))
            .catch(err => reject(err.message))
    })
}

export const use_get_album_music = (album_id: number, current: number, limit: number) => {
    return new Promise<music[]>((resolve, reject) => {
        request({ url: `http://${host}:${port}/front/music/album_id?album_id=${album_id}&current=${current}&limit=${limit}`, method: 'get' })
            .then(res => resolve(res.data?.musics as music[]))
            .catch(err => reject(err.message))
    })
}
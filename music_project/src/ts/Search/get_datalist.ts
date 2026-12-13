/**
 * @Author: ater
 * @Date: 2024/5/30 21:43:13
 * @LastEditors: ater
 * @LastEditTime: 2024/5/30 21:43:13
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
import { request, singer, music, album, mv, playlist, user } from "../../ts/request";
import { host,port } from "../../../public/config.json";

export const use_get_singer_list = (keyword: string, current: number, limit: number): Promise<singer[]> => {
    return new Promise<singer[]>((resolve, reject) => {
        request({ url: `http://${host}:${port}/front/search/singers?keyword=${keyword}&current=${current}&limit=${limit}`, method: "get" })
            .then(res => { resolve(res.data?.singers as singer[]) })
            .catch(err => { reject(err.message) })
    })
}
export const use_get_music_list = (keyword: string, current: number, limit: number): Promise<music[]> => {
    return new Promise<music[]>((resolve, reject) => {
        request({ url: `http://${host}:${port}/front/search/music?keyword=${keyword}&current=${current}&limit=${limit}`, method: "get" })
            .then(res => { resolve(res.data?.musics as music[]) })
            .catch(err => { reject(err.message) })
    })
}
export const use_get_album_list = (keyword: string, current: number, limit: number): Promise<album[]> => {
    return new Promise<album[]>((resolve, reject) => {
        request({ url: `http://${host}:${port}/front/search/albums?keyword=${keyword}&current=${current}&limit=${limit}`, method: "get" })
            .then(res => { resolve(res.data?.albums as album[]) })
            .catch(err => { reject(err.message) })
    })
}
export const use_get_mv_list = (keyword: string, current: number, limit: number): Promise<mv[]> => {
    return new Promise<mv[]>((resolve, reject) => {
        request({ url: `http://${host}:${port}/front/search/mv?keyword=${keyword}&current=${current}&limit=${limit}`, method: "get" })
            .then(res => { resolve(res.data?.mvs as mv[]) })
            .catch(err => { reject(err.message) })
    })
}
export const use_get_playlist_list = (keyword: string, current: number, limit: number): Promise<playlist[]> => {
    return new Promise<playlist[]>((resolve, reject) => {
        request({ url: `http://${host}:${port}/front/search/playlist?keyword=${keyword}&current=${current}&limit=${limit}`, method: "get" })
            .then(res => { resolve(res.data?.playlists as playlist[]) })
            .catch(err => { reject(err.message) })
    })
}
export const use_get_user_list = (keyword: string, current: number, limit: number): Promise<user[]> => {
    return new Promise<user[]>((resolve, reject) => {
        request({ url: `http://${host}:${port}/front/search/user?keyword=${keyword}&current=${current}&limit=${limit}`, method: "get" })
            .then(res => { resolve(res.data?.users as user[]) })
            .catch(err => { reject(err.message) })
    })
}
export const use_get_singer_total = (keyword: string) => {
    return new Promise<number>((resolve, reject) => {
        request({ url: `http://${host}:${port}/front/search/singers_total?keyword=${keyword}`, method: "get" })
            .then(res => { resolve(res.data?.total as number) })
            .catch(err => { reject(err.message) })
    })
}
export const use_get_album_total = (keyword: string) => {
    return new Promise<number>((resolve, reject) => {
        request({ url: `http://${host}:${port}/front/search/albums_total?keyword=${keyword}`, method: "get" })
            .then(res => { resolve(res.data?.total as number) })
            .catch(err => { reject(err.message) })
    })
}
export const use_get_mv_total = (keyword: string) => {
    return new Promise<number>((resolve, reject) => {
        request({ url: `http://${host}:${port}/front/search/mv_total?keyword=${keyword}`, method: "get" })
            .then(res => { resolve(res.data?.total as number) })
            .catch(err => { reject(err.message) })
    })
}
export const use_get_music_total = (keyword: string) => {
    return new Promise<number>((resolve, reject) => {
        request({ url: `http://${host}:${port}/front/search/music_total?keyword=${keyword}`, method: "get" })
            .then(res => { resolve(res.data?.total as number) })
            .catch(err => { reject(err.message) })
    })
}
export const use_get_user_total = (keyword: string) => {
    return new Promise<number>((resolve, reject) => {
        request({ url: `http://${host}:${port}/front/search/user_total?keyword=${keyword}`, method: "get" })
            .then(res => { resolve(res.data?.total as number) })
            .catch(err => { reject(err.message) })
    })
}
export const use_get_playlist_total = (keyword: string) => {
    return new Promise<number>((resolve, reject) => {
        request({ url: `http://${host}:${port}/front/search/playlist_total?keyword=${keyword}`, method: "get" })
            .then(res => { resolve(res.data?.total as number) })
            .catch(err => { reject(err.message) })
    })
} 
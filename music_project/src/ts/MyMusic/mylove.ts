
/*
 * @Author: zyl
 * @Date: 2024-06-15 19:19:24
 * @LastEditors: zyllin 1210928465@qq.com
 * @LastEditTime: 2024-06-18 13:17:52
 * @FilePath: \final-project_2024\2024上半学期期末项目\项目源码\music_project\src\ts\MyMusic\mylove.ts
 */
import { music, playlist, request, mv } from "../request";
import { host,port } from "../../../public/config.json";
/**
 * 返回用户的收藏歌曲
 * @param user_id 用户id
 * @param current 当前页
 * @param limit 限制
 * @returns 
 */
export const use_get_user_music = (user_id: number, current: number, limit: number): Promise<music[]> => {
    return new Promise<music[]>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/user/music?user_id=${user_id}&current=${current}&limit=${limit}`,
            method: 'get'
        })
            .then(res => resolve(res.data?.musics as music[]))
            .catch(err => reject(err.message))
    })
}

/**
 * 获取收藏歌曲数量
 * @param user_id 歌手id
 * @returns 
 */
export const use_get_user_music_total = (user_id: number): Promise<any> => {
    return new Promise<any>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/user/music_total?user_id=${user_id}`,
            method: 'get'
        })
            .then(res => resolve(res.data?.total))
            .catch(err => reject(err.message))
    })
}

/**
 * 返回用户的收藏歌单
 * @param user_id 用户id
 * @param current 当前页
 * @param limit 限制
 * @returns 
 */
export const use_get_user_playlist = (user_id: number, current: number, limit: number): Promise<playlist[]> => {
    return new Promise<playlist[]>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/user/playlist?user_id=${user_id}&current=${current}&limit=${limit}`,
            method: 'get'
        }).then(res => resolve(res.data?.playlists as playlist[]))
            .catch(err => reject(err.message))
    })
}

/**
 * 返回用户的收藏mv
 * @param user_id 用户id
 * @param current 当前页
 * @param limit 限制
 * @returns 
 */
export const use_get_user_mv = (user_id: number, current: number, limit: number): Promise<mv[]> => {
    return new Promise<mv[]>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/user/mv?user_id=${user_id}&current=${current}&limit=${limit}`,
            method: 'get'
        }).then(res => resolve(res.data?.mvs as mv[]))
            .catch(err => reject(err.message))
    })
}
/*
 * 获取收藏歌单数量
 * @param user_id 歌手id
 * @returns 
 */
export const use_get_user_playlist_total = (user_id: number): Promise<any> => {
    return new Promise<any>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/user/playlist_total?user_id=${user_id}`,
            method: 'get'
        })
            .then(res => resolve(res.data?.total))
            .catch(err => reject(err.message))
    })
}

/*
 * 获取收藏mv数量
 * @param user_id 歌手id
 * @returns 
 */
export const use_get_user_mv_total = (user_id: number): Promise<any> => {
    return new Promise<any>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/user/mv_total?user_id=${user_id}`,
            method: 'get'
        })
            .then(res => resolve(res.data?.total))
            .catch(err => reject(err.message))
    })
}

/*
 * @Author: zyl
 * @Date: 2024-06-15 21:33:14
 * @LastEditors: zyllin 1210928465@qq.com
 * @LastEditTime: 2024-06-18 14:38:58
 * @FilePath: \final-project_2024\2024上半学期期末项目\项目源码\music_project\src\ts\MyMusic\playhistory.ts
 */
import { music, mv, request } from "../request";
import { host,port } from "../../../public/config.json";
/** 
 * 返回用户的音乐播放历史
 * @param user_id 用户id
 * @param current 当前页
 * @param limit 限制
 * @returns 
 */
export const use_get_user_music_history = (user_id: number, current: number, limit: number): Promise<music[]> => {
    return new Promise<music[]>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/user/music_history?user_id=${user_id}&current=${current}&limit=${limit}`,
            method: 'get'
        }).then(res => resolve(res.data?.musics as music[]))
            .catch(err => reject(err.message))
    })
}

/**
 * 返回用户的mv播放历史
 * @param user_id 用户id
 * @param current 当前页
 * @param limit 限制
 * @returns 
 */
export const use_get_user_mv_history = (user_id: number, current: number, limit: number): Promise<mv[]> => {
    return new Promise<mv[]>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/user/mv_history?user_id=${user_id}&current=${current}&limit=${limit}`,
            method: 'get'
        }).then(res => resolve(res.data?.mvs as mv[]))
            .catch(err => reject(err.message))
    })
}

export const use_get_user_music_history_total = (user_id: number): Promise<any> => {
    return new Promise<any>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/user/music_history_total?user_id=${user_id}`,
            method: 'get'
        })
            .then(res => resolve(res.data?.total))
            .catch(err => reject(err.message))
    })
}

export const use_get_user_mv_history_total = (user_id: number): Promise<any> => {
    return new Promise<any>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/user/mv_history_total?user_id=${user_id}`,
            method: 'get'
        })
            .then(res => resolve(res.data?.total))
            .catch(err => reject(err.message))
    })
}
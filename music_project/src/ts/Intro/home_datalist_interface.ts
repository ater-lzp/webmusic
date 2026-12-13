/**
 * @Author: ater
 * @Date: 2024/5/27 14:10:05
 * @LastEditors: ater
 * @LastEditTime: 2024/5/29 14:17:57
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
import { music, mv, album, playlist } from "../request";
/**
 * 首页数据类表接口
 */
export interface Home_datalist {
    swipers: {
        current: number,
        limit: number,
        list: album[]
    },
    hot_mv: {
        current: number,
        limit: number,
        list: mv[]
    },
    hot_playlist: {
        current: number,
        limit: number,
        list: playlist[]
    },
    new_music: {
        current: number,
        limit: number,
        list: music[]
    },
    hot_list: {
        current: number,
        limit: number,
        list: music[]
    },
    new_list: {
        current: number,
        limit: number,
        list: music[]
    },
    improve_list: {
        current: number,
        limit: number,
        list: music[]
    }
}
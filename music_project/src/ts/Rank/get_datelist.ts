/**
 * @Author: ater
 * @Date: 2024/5/28 20:34:35
 * @LastEditors: ater
 * @LastEditTime: 2024/5/29 14:17:45
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
import { reactive } from "vue";
import { Rank } from "./Rank_interface";
import { request_hot_list, request_new_list, request_improve_list } from "../Intro/get_datalist";
/**
 * 数据列表
 */
export const datalist: Rank[] = reactive([
    {
        name: 'hot',
        title: '热门新歌',
        data: {
            current: 1,
            limit: 50,
            list: []
        }
    },
    {
        name: 'new',
        title: '热门歌曲',
        data: {
            current: 1,
            limit: 50,
            list: []
        }
    },
    {
        name: 'improve',
        title: '近期飙升',
        data: {
            current: 1,
            limit: 50,
            list: []
        }
    }
])
// const [{ data: { current: hot_current, limit: hot_limit } }, { data: { current: new_current, limit: new_limit } }, { data: { current: improve_current, limit: improve_limit } }] = datalist
/**
 * 获取热门音乐列表
 * @param current 当前页
 * @param limit 限制
 */
export const get_hot = async (current: number = 1, limit: number = 50) => {
    try {
        datalist[0].data.list = await request_hot_list(current, limit)
    } catch (error) { console.log(error); }
}
/**
 * 获取热门新歌音乐列表
 * @param current 当前页
 * @param limit 限制
 */
export const get_new = async (current: number = 1, limit: number = 50) => {
    try {
        datalist[1].data.list = await request_new_list(current, limit)
    } catch (error) { console.log(error); }
}
/**
 * 获取近期飙升音乐列表
 * @param current 当前页
 * @param limit 限制
 */
export const get_improve = async (current: number = 1, limit: number = 50) => {
    try {
        datalist[2].data.list = await request_improve_list(current, limit)
    } catch (error) { console.log(error); }
}
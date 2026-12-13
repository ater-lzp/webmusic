/**
 * @Author: ater
 * @Date: 2024/5/29 20:18:55
 * @LastEditors: ater
 * @LastEditTime: 2024/5/29 20:18:55
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
import { mv, category, request, comment } from "../request";
import { host,port } from "../../../public/config.json";
/**
 * 获取mv分类列表
 * @returns mv分类列表
 */
export const get_categories = (): Promise<category[]> => {
    return new Promise<category[]>((resolve, reject) => {
        request({ url: `http://${host}:${port}/front/mv/categories`, method: "get" })
            .then(res => { resolve(res.data?.categories as category[]) })
            .catch(err => { reject(err.message); })
    })
}
/**
 * 获取mv列表
 * @param category_id mv分类id
 * @param current 当前页
 * @param limit 限制
 * @returns mv列表
 */
export const get_mvs = (category_id: number, current: number, limit: number): Promise<mv[]> => {
    return new Promise<mv[]>((resolve, reject) => {
        request({ url: `http://${host}:${port}/front/mv/mv?category_id=${category_id}&current=${current}&limit=${limit}`, method: "get" })
            .then(res => { resolve(res.data?.mvs as mv[]) })
            .catch(err => { reject(err.message); })
    })
}
/**
 * 根据分类id获取mv总数
 * @param category_id mv分类id
 * @returns mv总数
 */
export const get_total = (category_id: number): Promise<number> => {
    return new Promise<number>((resolve, reject) => {
        request({ url: `http://${host}:${port}/front/mv/total?category_id=${category_id}`, method: "get" })
            .then(res => { resolve(res.data?.total as number) })
            .catch(err => { reject(err.message); })
    })
}

/**
 * 根据mvid获取mv链接
 * @param mv_id 
 * @returns 
 */
export const get_mv_url = (mv_id: number): Promise<string> => {
    return new Promise<string>((resolve, reject) => {
        request({ url: `http://${host}:${port}/front/mv/mv_url?mv_id=${mv_id}`, method: "get" })
            .then(res => { resolve(res.data?.mv_url as string) })
            .catch(err => { reject(err.message); })
    })
}


/**
 * 根据mv_id获取评论信息
 * @param mv_id 
 * @returns 
 */
export const get_mv_comment = (mv_id: number): Promise<comment[]> => {
    return new Promise<comment[]>((resolve, reject) => {
        request({ url: `http://${host}:${port}/front/comment/mv_id?mv_id=${mv_id}`, method: "get" })
            .then(res => { resolve(res.data?.comments as comment[]) })
            .catch(err => {
                reject(err.message)
            })
    })
}

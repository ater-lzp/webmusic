/**
 * @Author: ater
 * @Date: 2024/7/4 12:00:38
 * @LastEditors: ater
 * @LastEditTime: 2024/7/4 12:00:38
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
import { host, port } from "../../public/config.json";
import { request } from "./request";
export const use_add_click_count = (id: number, type: 'music' | 'mv') => {
    return new Promise<string>(async (resolve, reject) => {
        try {
            const res = await request({ url: `http://${host}:${port}/front/music/click_count?id=${id}&type=${type}`, method: 'post' })
            resolve(res.message)
        } catch (error: any) {
            reject(error.message)
        }
    })
}
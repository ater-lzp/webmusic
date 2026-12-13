/**
 * @Author: ater
 * @Date: 2024/6/23 15:19:41
 * @LastEditors: ater
 * @LastEditTime: 2024/6/23 15:19:41
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
import axios from "./login";
import type { Response } from "../../ts/request";
import { host, port } from "../../../public/config.json";
export const use_comment_list = (current: number, limit: number) => {
    return new Promise<Response>((resolve, reject) => {
        axios.get(`http://${host}:${port}/back/admin/comment_list?current=${current}&limit=${limit}`)
            .then(res => resolve(res as unknown as Response))
            .catch(err => reject(err.message))
    })
}

export const use_total = () => {
    return new Promise<number>((resolve, reject) => {
        axios.get(`http://${host}:${port}/back/admin/comment_total`)
            .then(res => resolve((res as unknown as Response).data?.total as number))
            .catch(err => reject(err.message))
    })
}

export const use_rm_comment = (comment_id: number) => {
    return new Promise<Response>((resolve, reject) => {
        axios.delete(`http://${host}:${port}/back/admin/del_comment?comment_id=${comment_id}`)
            .then(res => resolve(res as unknown as Response))
            .catch(err => reject(err.message))
    })
}
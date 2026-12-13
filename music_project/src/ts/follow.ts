import { request, singer } from "./request";
import { host,port } from "../../public/config.json";

export const use_get_singer_list = (user_id: number, current: number, limit: number) => {
    return new Promise<singer[]>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/user/singer_list?user_id=${user_id}&current=${current}&limit=${limit}`,
            method: 'get'
        })
            .then(res => { resolve(res.data?.singers as singer[]) })
            .catch(err => reject(err.message))
    })
}


export const use_get_singer_list_total = (user_id: number): Promise<number> => {
    return new Promise<number>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/user/singer_list_total?user_id=${user_id}`,
            method: 'get'
        })
            .then(res => { resolve(res.data?.total as number) })
            .catch(err => { reject(err.message) })
    })
}
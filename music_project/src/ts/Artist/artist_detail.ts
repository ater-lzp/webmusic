import { request, music, album, mv, Response } from "../request";
import { host,port } from "../../../public/config.json";

// 歌手详细信息
export interface singer_detail {
    "singer_id": number,
    "singer_name": string,
    "avatar_url"?: string,
    "desc"?: string,
    "follow_count": number
}

/**
 * 根据歌手id获取详细信息
 * @param singer_id 歌手id
 * @returns 歌手信息
 */
export const use_get_singerinfo = (singer_id: number): Promise<singer_detail> => {
    return new Promise<singer_detail>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/singer/info?singer_id=${singer_id}`,
            method: 'get'
        })
            .then(res => { resolve(res.data as singer_detail) })
            .catch(err => { reject(err.message) })
    })
}

/**
 * 根据歌手id获取音乐列表
 * @param singer_id 歌手id
 * @param current 
 * @param limit 
 * @returns 音乐列表
 */
export const use_get_artist_detail_music = (singer_id: number, current: number, limit: number): Promise<music[]> => {
    return new Promise<music[]>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/music/singer_id?singer_id=${singer_id}&current=${current}&limit=${limit}`,
            method: 'get'
        })
            .then(res => { resolve(res.data?.musics as music[]) })
            .catch(err => { reject(err.message) })
    })
}

/**
 * 根据歌手id获取mv列表
 * @param singer_id 歌手id
 * @param current 
 * @param limit 
 * @returns mv列表
 */
export const use_get_artist_detail_mv = (singer_id: number, current: number, limit: number): Promise<mv[]> => {
    return new Promise<mv[]>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/mv/singer_mv?singer_id=${singer_id}&current=${current}&limit=${limit}`,
            method: 'get'
        })
            .then(res => { resolve(res.data?.mvs as mv[]) })
            .catch(err => { reject(err.message) })
    })
}

/**
 * 根据歌手id获取专辑列表
 * @param singer_id 歌手id
 * @param current 
 * @param limit 
 * @returns 专辑列表
 */
export const use_get_artist_detail_album = (singer_id: number, current: number, limit: number): Promise<album[]> => {
    return new Promise<album[]>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/album/album_list?singer_id=${singer_id}&current=${current}&limit=${limit}`,
            method: 'get'
        })
            .then(res => { resolve(res.data?.albums as album[]) })
            .catch(err => { reject(err.message) })
    })
}

/**
 * 根据歌手id获取音乐数量
 * @param singer_id 歌手id
 * @returns 音乐数量
 */
export const use_get_artist_detail_music_total = (singer_id: number): Promise<number> => {
    return new Promise<number>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/singer/music_total?singer_id=${singer_id}`,
            method: 'get'
        })
            .then(res => { resolve(res.data?.total as number) })
            .catch(err => { reject(err.message) })
    })
}
/**
 * 根据歌手id获取mv数量
 * @param singer_id 歌手id
 * @returns mv数量
 */
export const use_get_artist_detail_mv_total = (singer_id: number): Promise<number> => {
    return new Promise<number>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/singer/mv_total?singer_id=${singer_id}`,
            method: 'get'
        })
            .then(res => { resolve(res.data?.total as number) })
            .catch(err => { reject(err.message) })
    })
}

/**
 * 根据歌手id获取专辑数量
 * @param singer_id 歌手id
 * @returns 专辑数量
 */
export const use_get_artist_detail_album_total = (singer_id: number): Promise<number> => {
    return new Promise<number>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/singer/album_total?singer_id=${singer_id}`,
            method: 'get'
        })
            .then(res => { resolve(res.data?.total as number) })
            .catch(err => { reject(err.message) })
    })
}

/**
 * 跳转到歌手详情页面
 * @param singer_id 歌手id
 * @param router 路由管理器
 */
export const use_to_artist_detail = (singer_id: number, router: any) => {
    router.push({ path: '/home/artistdetail', query: { singer_id } })
}

/**
 * 获取歌手是否被关注
 * @param user_id 
 * @param singer_id 
 * @returns 
 */
export const use_get_is_collect = (user_id: number, singer_id: number) => {
    return new Promise<boolean>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/user/singer_state?user_id=${user_id}&singer_id=${singer_id}`,
            method: 'get'
        })
            .then(res => { resolve(res.data?.is_collect as boolean) })
            .catch(err => { reject(err.message) })
    })
}

/**
 * 用户关注歌手
 * @param user_id 
 * @param singer_id 
 * @returns 
 */
export const use_collect = (user_id: number, singer_id: number) => {
    return new Promise<Response>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/user/singer?user_id=${user_id}&singer_id=${singer_id}`,
            method: 'post'
        })
            .then(res => resolve(res))
            .catch(err => { reject(err.message) })
    })
}

/**
 * 用户取消关注歌手
 * @param user_id 
 * @param singer_id 
 * @returns 
 */
export const use_not_collect = (user_id: number, singer_id: number) => {
    return new Promise<Response>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/user/singer?user_id=${user_id}&singer_id=${singer_id}`,
            method: 'delete'
        })
            .then(res => resolve(res))
            .catch(err => { reject(err.message) })
    })
}

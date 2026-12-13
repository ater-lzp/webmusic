import { playlist, request, Response } from "../request";
import { host, port, file_port, file_host } from "../../../public/config.json";
/**
 * 返回用户的自创歌单
 * @param user_id 用户id
 * @param current 当前页
 * @param limit 限制
 * @returns 
 */
export const use_get_user_user_playlist = (user_id: number, current: number, limit: number): Promise<playlist[]> => {
    return new Promise<playlist[]>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/user/user_playlist?user_id=${user_id}&current=${current}&limit=${limit}`,
            method: 'get'
        }).then(res => resolve(res.data?.playlists as playlist[]))
            .catch(err => reject(err.message))
    })
}

/**
 * 上传封面
 * @param formData 
 * @returns 
 */
export const use_upload_image = (formData: any) => {
    return new Promise<Response>((resolve, reject) => {
        request({
            url: `http://${file_host}:${file_port}/upload/image`,
            headers: { 'content-type': 'multipart/form-data' },
            method: 'post',
            body: formData
        }).then(res => resolve(res))
            .catch(err => reject(err.message))
    })
}

/**
 * 创建歌单
 * @param user_id 
 * @param playlist_name 
 * @param cover_url 
 * @param desc 
 * @param category_id 
 * @returns 
 */
export const use_create_playlist = (user_id: number, playlist_name: string, cover_url: string, desc: string, category_id: number) => {
    return new Promise<Response>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/user/new_playlist?user_id=${user_id}`,
            method: 'post',
            body: `playlist_name=${playlist_name}&cover_url=${cover_url}&desc=${desc}&category_id=${category_id}`
        }).then(res => resolve(res))
            .catch(err => reject(err.message))
    })
}

/**
 * 添加歌曲至歌单
 * @param music_id 
 * @param user_id 
 * @param playlist_id 
 * @returns 
 */
export const use_add_to_playlist = (music_id: number, user_id: number, playlist_id: number) => {
    return new Promise<Response>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/user/music_playlist?music_id=${music_id}&user_id=${user_id}&playlist_id=${playlist_id}`,
            method: 'post'
        })
            .then(res => resolve(res))
            .catch(err => reject(err.message))
    })
}

/**
 *  删除歌单
 * @param playlist_id 
 * @returns 
 */
export const use_rm_playlist = (playlist_id: number,user_id:number) => {
    return new Promise<Response>((resolve, reject) => {
        request({
            url: `http://${host}:${port}/front/user/user_playlist?playlist_id=${playlist_id}&user_id=${user_id}`,
            method: 'delete'
        })
            .then(res => resolve(res))
            .catch(err => reject(err.message))
    })
}
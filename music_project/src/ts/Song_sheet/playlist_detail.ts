/*
 * @Author: zyl
 * @Date: 2024-06-08 21:18:10
 * @LastEditors: zyllin 1210928465@qq.com
 * @LastEditTime: 2024-06-08 21:18:21
 * @FilePath: \final-project_2024\2024上半学期期末项目\项目源码\music_project\src\ts\Song_sheet\playlist_detail.ts
 */
import { request, Response } from "../request";
import { host,port } from "../../../public/config.json";
export const use_to_song_sheet_detail = (playlist_id: number, router: any) => {
  router.push({ path: "/home/songsheetdetail", query: { playlist_id } })
}


// 获取歌曲是否被收藏
export const use_get_is_collect = (user_id: number, playlist_id: number) => {
  return new Promise<boolean>((resolve, reject) => {
    request({ url: `http://${host}:${port}/front/user/playlist_state?user_id=${user_id}&playlist_id=${playlist_id}`, method: 'get' })
      .then(res => resolve(res.data?.is_collect as boolean))
      .catch(err => reject(err.message))
  })
}

//  添加音乐至收藏夹
export const use_collect = (user_id: number, playlist_id: number) => {
  return new Promise<Response>((resolve, reject) => {
    request({ url: `http://${host}:${port}/front/user/playlist?user_id=${user_id}&playlist_id=${playlist_id}`, method: 'post' })
      .then(res => resolve(res))
      .catch(err => reject(err.message))
  })

}

//  将音乐从收藏夹移除
export const use_not_collect = (user_id: number, playlist_id: number) => {
  return new Promise<Response>((resolve, reject) => {
    request({ url: `http://${host}:${port}/front/user/playlist?user_id=${user_id}&playlist_id=${playlist_id}`, method: 'delete' })
      .then(res => resolve(res))
      .catch(err => reject(err.message))
  })
}
/*
 * @Author: zyl
 * @Date: 2024-06-08 23:53:23
 * @LastEditors: zyllin 1210928465@qq.com
 * @LastEditTime: 2024-06-18 16:53:12
 * @FilePath: \final-project_2024\2024上半学期期末项目\项目源码\music_project\src\ts\Mv\mv_detail.ts
 */

import { request, mv, Response } from "../request";
import { host,port } from "../../../public/config.json";
import { use_add_click_count } from "../click_count";
/**
 * 跳转mv播放页面
 * @param mv_id 
 * @param router 
 */
export const use_to_mv_detail = (mv_id: number, router: any) => {
  router.push({ path: '/home/mv_detail', query: { mv_id } })
  use_add_click_count(mv_id, 'mv')
    .then(res => console.log(res))
    .catch(err => console.log(err))
}

export const use_get_mv = (mv_id: number) => {
  return new Promise<mv>((resolve, reject) => {
    request({ url: `http://${host}:${port}/front/mv/detail?mv_id=${mv_id}`, method: 'get' })
      .then(res => resolve(res.data?.mv as mv))
      .catch(err => reject(err.message))
  })
}

// 获取歌曲是否被收藏
export const use_get_is_collect = (user_id: number, mv_id: number) => {
  return new Promise<boolean>((resolve, reject) => {
    request({ url: `http://${host}:${port}/front/user/mv_state?user_id=${user_id}&mv_id=${mv_id}`, method: 'get' })
      .then(res => resolve(res.data?.is_collect as boolean))
      .catch(err => reject(err.message))
  })
}

//  添加mv至收藏夹
export const use_collect = (user_id: number, mv_id: number) => {
  return new Promise<Response>((resolve, reject) => {
    request({ url: `http://${host}:${port}/front/user/mv?user_id=${user_id}&mv_id=${mv_id}`, method: 'post' })
      .then(res => resolve(res))
      .catch(err => reject(err.message))
  })

}

//  将mv从收藏夹移除
export const use_not_collect = (user_id: number, mv_id: number) => {
  return new Promise<Response>((resolve, reject) => {
    request({ url: `http://${host}:${port}/front/user/mv?user_id=${user_id}&mv_id=${mv_id}`, method: 'delete' })
      .then(res => resolve(res))
      .catch(err => reject(err.message))
  })
}

/**
* 添加mv至播放历史
* @param user_id 
* @param mv_id 
*/
export const use_add_mv_playhistory = (user_id: number, mv_id: number) => {
  return new Promise<Response>((resolve, reject) => {
    request({ url: `http://${host}:${port}/front/user/mv_history?user_id=${user_id}&mv_id=${mv_id}`, method: 'post' })
      .then(res => resolve(res))
      .catch(err => reject(err.message))
  })
}
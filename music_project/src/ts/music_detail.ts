/**
 * @Author: ater
 * @Date: 2024/6/8 20:36:05
 * @LastEditors: ater
 * @LastEditTime: 2024/6/8 20:36:05
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
import { music, request, Response } from "./request";
import { host, port } from "../../public/config.json";
import { use_add_click_count } from "./click_count";
import axios from "axios";
// 编程导航
export const use_to_music_detail = (music_id: number, router: any) => {
  router.push({ path: '/home/music_detail', query: { music_id } })
  use_add_click_count(music_id, 'music')
    .then(res => console.log(res))
    .catch(err => console.log(err))
}

// 获取歌词
export const use_get_lyric = (lrc: string): Promise<string> => {
  return new Promise<string>((resolve, reject) => {
    axios({ url: lrc })
      .then(res => resolve(res.data))
      .catch(err => reject(err.message))
  })
}

// 获取歌曲信息
export const use_get_music = (music_id: number): Promise<music> => {
  return new Promise<music>((resolve, reject) => {
    request({ url: `http://${host}:${port}/front/music/detail?music_id=${music_id}`, method: 'get' })
      .then(res => resolve(res.data?.music as music))
      .catch(err => reject(err.message))
  })
}

// 获取歌曲是否被收藏
export const use_get_is_collect = (user_id: number, music_id: number) => {
  return new Promise<boolean>((resolve, reject) => {
    request({ url: `http://${host}:${port}/front/user/music_state?user_id=${user_id}&music_id=${music_id}`, method: 'get' })
      .then(res => resolve(res.data?.is_collect as boolean))
      .catch(err => reject(err.message))
  })
}

//  添加音乐至收藏夹
export const use_collect = (user_id: number, music_id: number) => {
  return new Promise<Response>((resolve, reject) => {
    request({ url: `http://${host}:${port}/front/user/music?user_id=${user_id}&music_id=${music_id}`, method: 'post' })
      .then(res => resolve(res))
      .catch(err => reject(err.message))
  })

}

//  将音乐从收藏夹移除
export const use_not_collect = (user_id: number, music_id: number) => {
  return new Promise<Response>((resolve, reject) => {
    request({ url: `http://${host}:${port}/front/user/music?user_id=${user_id}&music_id=${music_id}`, method: 'delete' })
      .then(res => resolve(res))
      .catch(err => reject(err.message))
  })
}

// 添加播放次数
export const use_add_play_count = (music_id: number) => {
  return new Promise<Response>((resolve, reject) => {
    request({ url: `http://${host}:${port}/front/music/play_count?music_id=${music_id}`, method: 'post' })
      .then(res => resolve(res))
      .catch(err => reject(err.message))
  })
}

let temp: number
let deg = 0
export const use_rotate = (dom: any) => {
  temp = setInterval(() => {
    deg += 1
    dom.style.transform = `rotate(${deg}deg)`
  }, 40)
}

export const use_pause = () => {
  clearInterval(temp)
}
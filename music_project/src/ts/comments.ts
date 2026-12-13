/**
 * @Author: ater
 * @Date: 2024/6/9 15:59:28
 * @LastEditors: ater
 * @LastEditTime: 2024/6/9 15:59:28
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
import { request, comment, Response } from "./request";
import { host,port } from "../../public/config.json";

// 获取评论
export const use_get_comments = (id: number, type: 'music' | 'mv', current: number, limit: number, user_id: number = 0) => {
    const url = `http://${host}:${port}/front/comment/${type == 'music' ? `music_id?music_id=${id}` : `mv_id?mv_id=${id}`}&current=${current}&limit=${limit}&user_id=${user_id}`
    return new Promise<comment[]>((resolve, reject) => {
        request({ url, method: 'get' })
            .then(res => { resolve(res.data?.comments as comment[]) })
            .catch(err => reject(err.message))
    })
}

// 发布音乐评论
export const use_publish_music_comment = (user_id: number, music_id: number, content: string) => {
    return new Promise<Response>((resolve, reject) => {
        request({
            'url': `http://${host}:${port}/front/comment/publish_music`,
            'method': 'post',
            'body': `user_id=${user_id}&music_id=${music_id}&content=${content}`
        })
            .then(res => resolve(res))
            .catch(err => reject(err.message))
    })
}

// 发布mv评论
export const use_publish_mv_comment = (user_id: number, mv_id: number, content: string) => {
    return new Promise<Response>((resolve, reject) => {
        request({
            'url': `http://${host}:${port}/front/comment/publish_mv`,
            'method': 'post',
            'body': `user_id=${user_id}&mv_id=${mv_id}&content=${content}`
        })
            .then(res => resolve(res))
            .catch(err => reject(err.message))
    })
}

// 添加获取取消点赞
export const use_to_set_like = (comment_id: number, user_id: number, like_count: number, is_liked: number) => {
    return new Promise<Response>((resolve, reject) => {
        if (!is_liked) {
            // 点赞
            request({ url: `http://${host}:${port}/front/comment/like`, method: 'post', body: `comment_id=${comment_id}&user_id=${user_id}&like_count=${like_count}` })
                .then(res => resolve(res))
                .catch(err => reject(err.message))
        } else {
            // 取消点赞
            request({ url: `http://${host}:${port}/front/comment/like`, method: 'delete', body: `comment_id=${comment_id}&user_id=${user_id}&like_count=${like_count}`, headers: { 'content-type': 'application/x-www-form-urlencoded' } })
                .then(res => resolve(res))
                .catch(err => reject(err.message))
        }
    })
}

// 删除评论
export const use_rm_comment = (comment_id: number, user_id: number) => {
    return new Promise<Response>((resolve, reject) => {
        request({ url: `http://${host}:${port}/front/comment/comment`, method: 'delete', headers: {  "content-type": 'application/x-www-form-urlencoded' }, body: `comment_id=${comment_id}&user_id=${user_id}` })
            .then(res => resolve(res))
            .catch(err => reject(err.message))
    })
}

// 获取评论总数
export const use_get_comments_total = (id: number, type: 'mv' | 'music') => {
    return new Promise<number>((resolve, reject) => {
        switch (type) {
            case 'music':
                request({ url: `http://${host}:${port}/front/comment/music_total?music_id=${id}`, method: 'get' })
                    .then(res => resolve(res.data?.total as number))
                    .catch(err => reject(err.message))
                break;
            case 'mv':
                request({ url: `http://${host}:${port}/front/comment/mv_total?mv_id=${id}`, method: 'get' })
                    .then(res => resolve(res.data?.total as number))
                    .catch(err => reject(err.message))
                break;
        }
    })
}
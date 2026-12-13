/*
 * @Author: zyl
 * @Date: 2024-05-26 21:21:19
 * @LastEditors: zyllin 1210928465@qq.com
 * @LastEditTime: 2024-06-11 21:29:56
 * @FilePath: \final-project_2024\2024上半学期期末项目\项目源码\server\control\front\album.js
 */
/**
 * @Author: ater
 * @Date: 2024/5/21 23:41:25
 * @LastEditors: ater
 * @LastEditTime: 2024/5/21 23:41:25
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
const query = require('../../module/dbutil')
const { paging } = require('../../public/js/paging')
const { join } = require('../../public/js/join')
const { compound } = require('../../public/js/compound')
module.exports = {
    do_album_list(req, res) {
        const { singer_id, current, limit } = req.query
        const SQL = `SELECT albums.album_id,albums.album_name,albums.cover_url,albums.date,singers.singer_id,singers.singer_name FROM albums
        JOIN singers ON albums.singer_id = singers.singer_id
        WHERE singers.singer_id = ? ORDER BY albums.date DESC LIMIT ?,?;`
        query(SQL, [Number(singer_id), paging(current, limit), Number(limit)])
            .then(results => {
                join(results, "cover_url", '/images')
                res.send({
                    code: 200,
                    data: {
                        albums: results
                    },
                    message: '获取成功'
                })
            })
            .catch(err => [
                res.status(500).send({
                    code: 500,
                    message: err.message
                })
            ])
    },
    do_album_info(req, res) {
        const { album_id } = req.query
        const SQL = `SELECT albums.album_id,albums.album_name,albums.cover_url,albums.date,singers.singer_id,singers.singer_name FROM albums
        JOIN singers ON albums.singer_id = singers.singer_id
        WHERE albums.album_id = ?;`
        query(SQL, [Number(album_id)])
            .then(results => {
                join(results, "cover_url", '/images')
                res.send({
                    code: 200,
                    data: {
                        album: results[0] ? results[0] : null
                    },
                    message: '获取成功'
                })
            })
            .catch(err => [
                res.status(500).send({
                    code: 500,
                    message: err.message
                })
            ])
    }
}
/**
 * @Author: ater
 * @Date: 2024/5/20 13:27:24
 * @LastEditors: ater
 * @LastEditTime: 2024/5/21 01:03:14
 * Description: 音乐模块
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
const query = require('../../module/dbutil')
const { compound } = require("../../public/js/compound")
const { join } = require('../../public/js/join')
const { paging } = require("../../public/js/paging")
module.exports = {
    do_music_url(req, res) {
        const { music_id } = req.query
        const SQL = `select url from musics where music_id=?;`
        query(SQL, [music_id])
            .then(results => {
                join(results, 'url', '/musics')
                if (results.length)
                    res.status(200).send({
                        code: 200,
                        data: {
                            url: results[0].url
                        },
                        message: "获取成功"
                    })
                else
                    res.status(404).send({
                        code: 404,
                        message: "暂无该歌曲"
                    })
            })
            .catch(err => {
                res.status(500).send({
                    code: 500,
                    message: err.message
                })
            })
    },
    do_lyrics_url(req, res) {
        const { music_id } = req.query
        const SQL = `select lyrics_url from musics where music_id=?;`
        query(SQL, [music_id])
            .then(results => {
                join(results, 'lyrics_url', '/lyrics')
                if (results.length)
                    res.status(200).send({
                        code: 200,
                        data: {
                            url: results[0].lyrics_url
                        },
                        message: "获取成功"
                    })
                else
                    res.status(404).send({
                        code: 404,
                        message: "暂无该歌曲"
                    })
            })
            .catch(err => {
                res.status(500).send({
                    code: 500,
                    message: err.message
                })
            })
    },
    // 根据歌单id获取音乐列表
    do_playlist_id(req, res) {
        const { playlist_id, current, limit } = req.query
        const SQL = `SELECT musics.music_id,musics.music_name,musics.length,musics.album_id,albums.album_name,musics.img_url,musics.play_count,musics.click_count,musics.public_time,musics.size,
            JSON_ARRAYAGG(JSON_OBJECT('singer_id', singers.singer_id,'singer_name', singers.singer_name)) singers FROM musics 
            left join playlist_music ON musics.music_id = playlist_music.music_id
            left join playlists ON playlists.playlist_id = playlist_music.playlist_id
            left join albums ON musics.album_id = albums.album_id
            left join music_singer ON music_singer.music_id = musics.music_id
            left join singers ON singers.singer_id = music_singer.singer_id 
            WHERE playlists.playlist_id=? GROUP BY musics.music_id ORDER BY musics.play_count DESC LIMIT ?,?;`
        query(SQL, [Number(playlist_id), paging(current, limit), Number(limit)])
            .then(results => {
                compound(results, 'img_url')
                res.status(200).send({
                    code: 200,
                    data: {
                        musics: results
                    },
                    message: "获取成功"
                })
            })
            .catch(err => [
                res.status(500).send({
                    code: 500,
                    message: err.message
                })
            ])
    },
    // 根据歌手id获取所有音乐
    do_singer_id(req, res) {
        const { singer_id, current, limit } = req.query
        const SQL = `SELECT musics.music_id,musics.music_name,musics.length,musics.album_id,albums.album_name,musics.img_url,musics.play_count,musics.click_count,musics.public_time,musics.size,
        JSON_ARRAYAGG(JSON_OBJECT('singer_id', singers.singer_id,'singer_name', singers.singer_name)) singers FROM singers
         left join music_singer ON singers.singer_id = music_singer.singer_id
         left join musics ON musics.music_id = music_singer.music_id
         left join albums ON musics.album_id = albums.album_id
        WHERE singers.singer_id = ? GROUP BY musics.music_id,musics.public_time ORDER BY musics.public_time DESC LIMIT ?,?;`
        query(SQL, [Number(singer_id), paging(current, limit), Number(limit)])
            .then(results => {
                compound(results, 'img_url')
                res.status(200).send({
                    code: 200,
                    data: {
                        musics: results
                    },
                    message: "获取成功"
                })
            })
            .catch(err => {
                res.status(500).send({
                    code: 500,
                    message: err.message
                })
            })
    },
    // 根据专辑id获取音乐列表
    do_album_id(req, res) {
        const { album_id, current, limit } = req.query
        const SQL = `SELECT musics.music_id,musics.music_name,musics.length,musics.album_id,albums.album_name,musics.img_url,musics.play_count,musics.click_count,musics.public_time,musics.size,JSON_ARRAYAGG(JSON_OBJECT('singer_id', singers.singer_id,'singer_name', singers.singer_name)) singers FROM albums
        JOIN musics ON musics.album_id = albums.album_id
        JOIN music_singer ON music_singer.music_id = musics.music_id
        left join singers ON singers.singer_id = music_singer.singer_id
        WHERE albums.album_id = ?  GROUP BY musics.music_id  ORDER BY musics.public_time DESC LIMIT ?,?;`
        query(SQL, [Number(album_id), paging(current, limit), Number(limit)])
            .then(results => {
                compound(results, 'img_url')
                res.status(200).send({
                    code: 200,
                    data: {
                        musics: results
                    },
                    message: "获取成功"
                })
            })
            .catch(err => {
                res.send({
                    code: 500,
                    message: err.message
                })
            })
    },
    do_detail(req, res) {
        const { music_id } = req.query
        const SQL = ` SELECT musics.music_id,musics.music_name,musics.length,musics.album_id,albums.album_name,musics.img_url,musics.play_count,musics.click_count,musics.public_time,musics.size,
JSON_ARRAYAGG(JSON_OBJECT('singer_id', singers.singer_id,'singer_name', singers.singer_name)) singers FROM singers
RIGHT JOIN music_singer ON singers.singer_id = music_singer.singer_id
RIGHT JOIN musics ON musics.music_id = music_singer.music_id
LEFT JOIN albums ON musics.album_id = albums.album_id
WHERE musics.music_id = ? GROUP BY musics.music_id;`
        query(SQL, [music_id])
            .then(results => {
                compound(results, 'img_url')
                if (results.length)
                    res.status(200).send({
                        code: 200,
                        data: {
                            music: results[0]
                        },
                        message: "获取成功"
                    })
                else
                    res.status(404).send({
                        code: 404,
                        message: "暂无该歌曲"
                    })
            })
            .catch(err => {
                res.status(500).send({
                    code: 500,
                    message: err.message
                })
            })
    },
    async do_play_count(req, res) {
        const { music_id } = req.query
        const result = await query('update musics set play_count = play_count + 1 where music_id=?', [Number(music_id)])
        if (result.affectedRows) {
            res.send({
                code: 200,
                message: '增加成功'
            })
        } else {
            res.status(400).send({ code: 400, message: '增加失败' })
        }
    },
    async do_click_count(req, res) {
        const { id, type } = req.query
        let sql
        switch (type) {
            case 'music':
                sql = 'update musics set click_count = click_count+1 where music_id = ?;'
                break;
            case 'mv':
                sql = 'update mv set click_count = click_count+1 where mv_id = ?;'
                break;
            default:
                res.status(400).send({ code: 400, message: '参数错误' })
                return
        }
        try {
            const result = await query(sql, [Number(id), Number(id)])
            if (result.affectedRows)
                res.send({ code: 200, message: '增加点击次数成功' })
            else
                res.status(400).send({ code: 400, message: '增加点击次数失败' })
        } catch (error) {
            console.log(error);
            res.status(500).send({ code: 500, message: error.message })
        }
    }
}
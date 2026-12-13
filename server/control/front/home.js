/*
 * @Author: zyl
 * @Date: 2024-05-19 15:42:04
 * @LastEditors: zyllin 1210928465@qq.com
 * @LastEditTime: 2024-05-20 23:29:59
 * @FilePath: \final-project_2024\2024上半学期期末项目\项目源码\server\control\front\home.js
 */
const query = require('../../module/dbutil')
const { paging } = require('../../public/js/paging')
const { compound } = require('../../public/js/compound')
const { join } = require('../../public/js/join')
module.exports = {
    // 热门mv列表
    do_mv_list(req, res) {
        let { current, limit } = req.query
        const SQL = `SELECT mv.mv_id,mv.mv_name ,mv.play_count,mv.click_count,mv.public_time,mv.cover_url,mv.length,mv.size,
        JSON_ARRAYAGG(
            JSON_OBJECT(
              'singer_id', singers.singer_id,
              'singer_name', singers.singer_name
            )
          ) AS singers
        FROM mv
        JOIN mv_singer ON mv_singer.mv_id = mv.mv_id
        JOIN singers  ON singers.singer_id = mv_singer.singer_id
        GROUP BY mv.mv_id ORDER BY mv.play_count DESC LIMIT ?,?;`
        query(SQL, [paging(current, limit), Number(limit)])
            .then(results => {
                compound(results, 'cover_url')
                res.send({
                    code: 200,
                    data: { mvs: results },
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
    // 热门歌单列表
    do_hot_playlist(req, res) {
        let { current, limit } = req.query
        const SQL = `select playlist_id, playlist_name,user_id,create_time,cover_url,collect_count from playlists order by collect_count desc limit ?,?;`
        query(SQL, [paging(current, limit), Number(limit)]).then(results => {
            join(results, 'cover_url', '/images')
            res.send({
                code: 200,
                data: { playlists: results },
                message: "获取成功"
            })
        }).catch(err => {
            res.status(500).send({
                code: 500,
                message: err.message
            })
        })
    },
    //最新歌曲排行
    do_new_music(req, res) {
        let { current, limit } = req.query
        query(`select musics.music_id,musics.music_name,musics.length,musics.album_id,albums.album_name,musics.img_url,musics.play_count,musics.click_count,musics.public_time,musics.size,
        JSON_ARRAYAGG(JSON_OBJECT('singer_id',singers.singer_id,'singer_name',singers.singer_name)) as singers from 
        musics join music_singer on musics.music_id=music_singer.music_id
        join singers on music_singer.singer_id=singers.singer_id
        join albums on albums.album_id=musics.album_id
        GROUP BY musics.music_id order by public_time desc limit ?,?`, [paging(current, limit), Number(limit)]).then(results => {
            compound(results, 'img_url')
            res.send({
                code: 200,
                data: { musics: results },
                message: '获取成功'
            })
        }).catch(err => {
            res.status(500).send({ code: 500, message: err.message })
        })
    },
    //热门歌曲排行
    do_hot_list(req, res) {
        let { current, limit } = req.query
        query(`select musics.music_id,musics.music_name,musics.length,musics.album_id,albums.album_name,musics.img_url,musics.play_count,musics.click_count,musics.public_time,musics.size,
        JSON_ARRAYAGG(JSON_OBJECT('singer_id',singers.singer_id,'singer_name',singers.singer_name)) as singers from 
        musics join music_singer on musics.music_id=music_singer.music_id
        join singers on music_singer.singer_id=singers.singer_id
        join albums on albums.album_id=musics.album_id
        GROUP BY musics.music_id order by play_count desc limit ?,?`, [paging(current, limit), Number(limit)]).then(results => {
            compound(results, 'img_url')
            res.send({
                code: 200,
                data: { musics: results },
                message: '获取成功'
            })
        }).catch(err => {
            res.status(500).send({ code: 500, message: err.message })
        })
    },
    //热门新歌排行榜
    do_new_list(req, res) {
        let { current, limit } = req.query
        query(`select musics.music_id,musics.music_name,musics.length,musics.album_id,albums.album_name,musics.img_url,musics.play_count,musics.click_count,musics.public_time,musics.size,
        JSON_ARRAYAGG(JSON_OBJECT('singer_id',singers.singer_id,'singer_name',singers.singer_name)) as singers from 
        musics join music_singer on musics.music_id=music_singer.music_id
        join singers on music_singer.singer_id=singers.singer_id
        join albums on albums.album_id=musics.album_id
        GROUP BY musics.music_id order by public_time desc,play_count desc limit ?,?`, [paging(current, limit), Number(limit)]).then(results => {
            compound(results, 'img_url')
            res.send({
                code: 200,
                data: { musics: results },
                message: '获取成功'
            })
        }).catch(err => {
            res.status(500).send({ code: 500, message: err.message })
        })
    },
    //近期飙升歌曲排行榜排行榜
    do_improve_list(req, res) {
        let { current, limit } = req.query
        query(`select musics.music_id,musics.music_name,musics.length,musics.album_id,albums.album_name,musics.img_url,musics.play_count,musics.click_count,musics.public_time,musics.size,
        JSON_ARRAYAGG(JSON_OBJECT('singer_id',singers.singer_id,'singer_name',singers.singer_name)) as singers from 
        musics join music_singer on musics.music_id=music_singer.music_id
        join singers on music_singer.singer_id=singers.singer_id
        join albums on albums.album_id=musics.album_id
        GROUP BY musics.music_id order by click_count desc,public_time desc limit ?,?`, [paging(current, limit), Number(limit)]).then(results => {
            compound(results, 'img_url')
            res.send({
                code: 200,
                data: { musics: results },
                message: '获取成功'
            })
        }).catch(err => {
            res.status(500).send({ code: 500, message: err.message })
        })
    },
    //轮播推荐专辑列表
    do_album_list(req, res) {
        let { current, limit } = req.query
        query(`select albums.album_id,albums.album_name,albums.cover_url,albums.date,singers.singer_id,singers.singer_name from albums
        join singers on albums.singer_id=singers.singer_id
        order by albums.date desc limit ?,?;`, [paging(current, limit), Number(limit)]).then(results => {
            join(results, 'cover_url', '/images')
            res.send({
                code: 200,
                data: { albums: results },
                message: '获取成功'
            })
        }).catch(err => {
            res.status(500).send({ code: 500, message: err.message })
        })
    }

}
const { paging } = require('../../public/js/paging')
const query = require('../../module/dbutil')
const { join } = require('../../public/js/join')
const { compound } = require('../../public/js/compound')
const { serverConfig: { public_host, port } } = require("../../config")
module.exports = {
    //根据内容搜索歌手列表
    do_singers(req, res) {
        let { keyword, current, limit } = req.query
        query(`select * from singers where singer_name like ? order by follow_count desc  limit ?,?`, [`%${keyword}%`, paging(current, limit), Number(limit)])
            .then(results => {
                join(results, 'avatar_url', '/images')
                res.send({
                    code: 200,
                    data: { singers: results },
                    message: '获取成功'
                })
            }).catch(err => { res.status(500).send({ code: 500, message: err.message }) })
    },
    //根据内容搜索专辑列表
    do_albums(req, res) {
        let { keyword, current, limit } = req.query
        query(`SELECT albums.album_id,albums.album_name,albums.cover_url,albums.date,singers.singer_name,singers.singer_id FROM albums 
        JOIN singers ON albums.singer_id = singers.singer_id 
        WHERE albums.album_name LIKE ? ORDER BY albums.date DESC LIMIT ?,?;`, [`%${keyword}%`, paging(current, limit), Number(limit)])
            .then(results => {
                join(results, 'cover_url', '/images')
                res.send({
                    code: 200,
                    data: { albums: results },
                    message: '获取成功'
                })
            }).catch(err => { res.status(500).send({ code: 500, message: err.message }) })
    },
    // 根据内容搜索mv列表
    do_mv(req, res) {
        let { keyword, current, limit } = req.query
        query(`select mv.mv_id,mv.mv_name ,mv.play_count,mv.click_count,mv.public_time,mv.cover_url,mv.length,mv.size,
        JSON_ARRAYAGG(JSON_OBJECT('singer_id', singers.singer_id,'singer_name', singers.singer_name)) AS singers
        from mv join mv_singer 
        on mv.mv_id=mv_singer.mv_id 
        join singers on singers.singer_id=mv_singer.singer_id
        where mv.mv_name like ? 
        group by mv.mv_id
        order by click_count desc limit ?,?`, [`%${keyword}%`, paging(current, limit), Number(limit)])
            .then(results => {
                compound(results, 'cover_url')
                res.send({
                    code: 200,
                    data: { mvs: results },
                    message: '获取成功'
                })
            }).catch(err => { res.status(500).send({ code: 500, message: err.message }) })
    },
    //根据内容搜索歌曲列表
    do_music(req, res) {
        let { keyword, current, limit } = req.query
        query(`select musics.music_id,musics.music_name,musics.length,musics.album_id,albums.album_name,musics.img_url,musics.play_count,musics.click_count,musics.public_time,musics.size,
        JSON_ARRAYAGG(JSON_OBJECT('singer_id',singers.singer_id,'singer_name',singers.singer_name)) as singers from musics 
        LEFT JOIN music_singer on musics.music_id=music_singer.music_id
        LEFT JOIN singers on music_singer.singer_id=singers.singer_id
        LEFT JOIN albums on albums.album_id=musics.album_id
        where musics.music_name like ?
        GROUP BY musics.music_id order by click_count desc limit ?,?;`, [`%${keyword}%`, paging(current, limit), Number(limit)])
            .then(results => {
                compound(results, 'img_url')
                res.send({
                    code: 200,
                    data: { musics: results },
                    message: '获取成功'
                })
            }).catch(err => { res.status(500).send({ code: 500, message: err.message }) })
    },
    do_user(req, res) {
        let { keyword, current, limit } = req.query
        query(`SELECT user_id,user_name,avatar_url FROM users where users.user_name like ? ORDER BY users.reg_time limit ?,?;`, [`%${keyword}%`, paging(current, limit), Number(limit)])
            .then(results => {
                join(results, 'avatar_url', '/images', public_host, port, '')
                res.send({
                    code: 200,
                    data: { users: results },
                    message: '获取成功'
                })
            }).catch(err => { res.status(500).send({ code: 500, message: err.message }) })
    },
    do_playlist(req, res) {
        let { keyword, current, limit } = req.query
        query(`SELECT playlists.playlist_id,playlists.playlist_name,users.user_id,playlists.create_time,playlists.cover_url,playlists.collect_count FROM playlists
        LEFT JOIN user_playlist ON user_playlist.playlist_id = playlists.playlist_id
        LEFT JOIN users ON user_playlist.user_id = users.user_id
         WHERE playlists.playlist_name like ? ORDER BY playlists.collect_count DESC limit ?,?;`, [`%${keyword}%`, paging(current, limit), Number(limit)])
            .then(results => {
                join(results, 'cover_url', '/images')
                res.send({
                    code: 200,
                    data: { playlists: results },
                    message: '获取成功'
                })
            }).catch(err => { res.status(500).send({ code: 500, message: err.message }) })
    },
    do_singers_total(req, res) {
        const { keyword } = req.query
        query(`SELECT count(singer_id) total FROM singers WHERE  singer_name like ?;`, [`%${keyword}%`])
            .then(results => {
                res.send({
                    code: 200,
                    data: results[0],
                    message: '获取成功'
                })
            }).catch(err => { res.status(500).send({ code: 500, message: err.message }) })
    },
    do_albums_total(req, res) {
        const { keyword } = req.query
        query(`SELECT count(album_id) total FROM albums WHERE  album_name like ?;`, [`%${keyword}%`])
            .then(results => {
                res.send({
                    code: 200,
                    data: results[0],
                    message: '获取成功'
                })
            }).catch(err => { res.status(500).send({ code: 500, message: err.message }) })
    },
    do_mv_total(req, res) {
        const { keyword } = req.query
        query(`SELECT count(mv_id) total FROM mv WHERE  mv_name like ?;`, [`%${keyword}%`])
            .then(results => {
                res.send({
                    code: 200,
                    data: results[0],
                    message: '获取成功'
                })
            }).catch(err => { res.status(500).send({ code: 500, message: err.message }) })
    },
    do_music_total(req, res) {
        const { keyword } = req.query
        query(`SELECT count(music_id) total FROM musics WHERE  music_name like ?`, [`%${keyword}%`])
            .then(results => {
                res.send({
                    code: 200,
                    data: results[0],
                    message: '获取成功'
                })
            }).catch(err => { res.status(500).send({ code: 500, message: err.message }) })
    },
    do_user_total(req, res) {
        const { keyword } = req.query
        query(`SELECT count(user_id) total FROM users WHERE  user_name like ?;`, [`%${keyword}%`])
            .then(results => {
                res.send({
                    code: 200,
                    data: results[0],
                    message: '获取成功'
                })
            }).catch(err => { res.status(500).send({ code: 500, message: err.message }) })
    },
    do_playlist_total(req, res) {
        const { keyword } = req.query
        query(`SELECT count(playlist_id) total FROM playlists WHERE  playlist_name like ?;`, [`%${keyword}%`])
            .then(results => {
                res.send({
                    code: 200,
                    data: results[0],
                    message: '获取成功'
                })
            }).catch(err => { res.status(500).send({ code: 500, message: err.message }) })
    }
}
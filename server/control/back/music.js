/*
 * @Author: zyl
 * @Date: 2024-06-22 20:43:34
 * @LastEditors: zyllin 1210928465@qq.com
 * @LastEditTime: 2024-06-25 10:06:02
 * @FilePath: \final-project_2024\2024上半学期期末项目\项目源码\server\control\back\music.js
 */
const query = require('../../module/dbutil')
const { paging } = require('../../public/js/paging')
const { compound } = require("../../public/js/compound")

const { join } = require('../../public/js/join')

module.exports = {
    // 上传音乐
    async do_upload(req, res) {
        let { music_name, length, album_id, url, img_url, lyrics_url, singers } = req.body
        let insert_music_sql = `insert into musics values(null,?,?,?,?,?,?,0,0,?,0)`
        let insert_signer_sql = `insert into music_singer values `
        let select_music_id_sql = `select * from musics order by music_id desc limit 0,1`

        let insertMusicResult = await query(insert_music_sql, [music_name, length, album_id ? album_id : null, url, img_url, lyrics_url, Date.now()])

        if (insertMusicResult.affectedRows) {
            let music_obj = await query(select_music_id_sql, [])
            let music_id = music_obj[0].music_id

            if (singers.length) {
                singers.forEach(item => {
                    console.log(item);
                    insert_signer_sql += `(${Number(music_id)},${Number(item.singer_id)}),`
                })
                insert_signer_sql = insert_signer_sql.substring(0, insert_signer_sql.length - 1)
                await query(insert_signer_sql, [])
            }

            res.status(200).send({
                code: 200,
                message: '添加成功'
            })
        } else res.status(404).send({
            code: 404,
            message: "请求参数有误"
        })
    },

    //修改音乐
    async do_update(req, res) {
        let { music_id, music_name, length, url, img_url, lyrics_url } = req.body
        let update_music_sql = `update musics set music_name=?,length=?,url=?,img_url=?,lyrics_url=? where music_id=?`
        query(update_music_sql, [music_name, length, url, img_url, lyrics_url, Number(music_id)])
            .then(results => {
                if (results.affectedRows) {
                    res.status(200).send({
                        code: 200,
                        message: "修改音乐成功"
                    })
                } else res.status(404).send({
                    code: 404,
                    message: "请求参数有误"
                })
            })
            .catch(err => [
                res.status(500).send({
                    code: 500,
                    message: err.message
                })
            ])

    },
    //删除音乐
    async do_del(req, res) {
        let { music_id } = req.query
        let sql = `
        delete from playlist_music where music_id=?;
        delete from music_singer where music_id=?;
        delete from musics where music_id=?`
        query(sql, [Number(music_id), Number(music_id), Number(music_id)])
            .then(results => {
                res.status(200).send({
                    code: 200,
                    message: "删除成功"
                })
            })
            .catch(err => [
                res.status(500).send({
                    code: 500,
                    message: err.message
                })
            ])
    },
    //获取所有音乐
    do_list(req, res) {
        let { current, limit } = req.query
        sql = `select musics.music_id,musics.music_name,musics.url,musics.length,musics.lyrics_url,musics.album_id,albums.album_name,musics.img_url,musics.play_count,musics.click_count,musics.public_time,musics.size,
        JSON_ARRAYAGG(JSON_OBJECT('singer_id',singers.singer_id,'singer_name',singers.singer_name)) as singers from musics 
        LEFT JOIN music_singer on musics.music_id=music_singer.music_id
        LEFT JOIN singers on music_singer.singer_id=singers.singer_id
        LEFT JOIN albums on albums.album_id=musics.album_id
        GROUP BY musics.music_id ORDER BY musics.public_time DESC LIMIT ?,?;`
        query(sql, [paging(current, limit), Number(limit)])
            .then(results => {
                join(results, 'url', '/musics')
                join(results, 'lyrics_url', '/lyrics')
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
    // 获取音乐总数
    do_total(req, res) {
        query(`SELECT count(*) total FROM musics`, [])
            .then(results => {
                res.status(200).send({
                    code: 200,
                    data: results[0],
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
    do_singers(req, res) {
        query(`SELECT singer_id,singer_name FROM singers;`, [])
            .then(results => {
                res.status(200).send({
                    code: 200,
                    data: { singers: results },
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
    do_albums(req, res) {
        query(`SELECT album_id,album_name FROM albums;`, [])
            .then(results => {
                res.status(200).send({
                    code: 200,
                    data: { albums: results },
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
    do_mv_total(req, res) {
        query(`SELECT count(*) total FROM mv`, [])
            .then(results => {
                res.status(200).send({
                    code: 200,
                    data: results[0],
                    message: "获取成功"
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
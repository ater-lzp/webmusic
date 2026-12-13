/**
 * @Author: zyl
 * Description: 歌单模块
 * @LastEditors: ater
 * @LastEditTime: 2024/5/21 23:24:54
 */
const query = require('../../module/dbutil')
const { paging } = require('../../public/js/paging')
const { join } = require('../../public/js/join')

module.exports = {
    //歌单分类
    do_categories(req, res) {
        query(`select * from playlist_categories`, []).then(results => {
            res.send({
                code: 200,
                data: { categories: results },
                message: '获取成功'
            })
        }).catch(err => {
            res.status(500).send({
                code: 500,
                message: err.message
            })
        })

    },
    // 分类id获取歌单列表
    do_playlist_list(req, res) {
        let { category_id, current, limit } = req.query
        query(`select playlists.playlist_id,playlists.playlist_name,playlists.user_id,playlists.create_time,playlists.cover_url,playlists.collect_count from playlist_categories
        join playlists on playlist_categories.category_id=playlists.category_id
        where playlist_categories.category_id=? and playlists.user_id is null  order by collect_count desc limit ?,?
        `, [category_id, paging(current, limit), Number(limit)]).then(results => {
            join(results, 'cover_url', '/images')
            res.send({
                code: 200,
                data: { playlists: results },
                message: '获取成功'
            })
        }).catch(err => {
            res.status(500).send({
                code: 500,
                message: err.message
            })
        })
    },
    // 根据歌单id获取歌单详情信息
    do_info(req, res) {
        let { playlist_id } = req.query
        query(`select * from playlists where playlist_id=?`, playlist_id).then(results => {
            join(results, 'cover_url', '/images')
            res.send({
                code: 200,
                data: results[0],
                message: '获取成功'
            })
        }).catch(err => {
            res.status(500).send({ code: 500, message: err.message })
        })
    },
    do_total(req, res) {
        const { category_id } = req.query
        const SQL = `SELECT count(playlists.category_id) total FROM playlists 
        JOIN playlist_categories ON playlist_categories.category_id =  playlists.category_id
        WHERE playlists.category_id = ?;`
        query(SQL, category_id).then(results => {
            res.send({
                code: 200,
                data: results[0],
                message: '获取成功'
            })
        }).catch(err => {
            res.status(500).send({ code: 500, message: err.message })
        })
    }
}
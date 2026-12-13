/**
 * @Author: ater
 * @Date: 2024/5/21 22:41:40
 * @LastEditors: ater
 * @LastEditTime: 2024/5/21 22:41:40
 * Description: mv模块
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
const query = require('../../module/dbutil')
const { paging } = require('../../public/js/paging')
const { join } = require('../../public/js/join')
const { compound } = require('../../public/js/compound')

module.exports = {
    do_categories(req, res) {
        const SQL = `select * from mv_categories;`
        query(SQL, [])
            .then(results => {
                res.status(200).send({
                    code: 200,
                    data: {
                        categories: results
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
    }
    , do_mv(req, res) {
        const { category_id, current, limit } = req.query
        const SQL = `SELECT mv.mv_id,mv.mv_name,mv.play_count,mv.click_count,mv.public_time,mv.cover_url,mv.length,mv.size,
        JSON_ARRAYAGG(JSON_OBJECT('singer_id', singers.singer_id,'singer_name', singers.singer_name)) singers FROM mv
        JOIN mv_singer ON mv.mv_id =mv_singer.mv_id
        JOIN singers ON singers.singer_id = mv_singer.singer_id
        WHERE mv.category_id=? GROUP BY mv.mv_id ORDER BY mv.public_time desc LIMIT ?,?;`
        query(SQL, [Number(category_id), paging(current, limit), Number(limit)])
            .then(results => {
                compound(results, 'cover_url')
                res.status(200).send({
                    code: 200,
                    data: {
                        mvs: results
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
    }
    , do_mv_url(req, res) {
        const { mv_id } = req.query
        const SQL = `select url from mv where mv_id=?;`
        query(SQL, [Number(mv_id)])
            .then(results => {
                if (results.length) {
                    join(results, 'url', '/mv')
                    res.status(200).send({
                        code: 200,
                        data: {
                            mv_url: results[0].url
                        },
                        message: "获取成功"
                    })
                } else
                    res.status(404).send({
                        code: 404,
                        message: "歌曲不存在"
                    })
            })
            .catch(err => {
                res.status(500).send({
                    code: 500,
                    message: err.message
                })
            })
    }
    , do_singer_mv(req, res) {
        const { singer_id, current, limit } = req.query
        const SQL = `SELECT mv.mv_id,mv.mv_name,mv.play_count,mv.click_count,mv.public_time,mv.cover_url,mv.length,mv.size,
        JSON_ARRAYAGG(JSON_OBJECT('singer_id', singers.singer_id,'singer_name', singers.singer_name)) singers FROM mv
        JOIN mv_singer ON mv_singer.mv_id = mv.mv_id
        JOIN singers ON mv_singer.singer_id = singers.singer_id
        WHERE singers.singer_id=? GROUP BY mv.mv_id ORDER BY mv.public_time DESC LIMIT ?,?;`
        query(SQL, [Number(singer_id), paging(current, limit), Number(limit)])
            .then(results => {
                compound(results, 'cover_url')
                res.status(200).send({
                    code: 200,
                    data: {
                        mvs: results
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
    do_total(req, res) {
        const { category_id } = req.query
        const SQL = `SELECT count(mv.category_id) total FROM mv 
        JOIN mv_categories ON mv_categories.category_id =  mv.category_id
        WHERE mv.category_id = ?`
        query(SQL, category_id).then(results => {
            res.send({
                code: 200,
                data: results[0],
                message: '获取成功'
            })
        }).catch(err => {
            res.status(500).send({ code: 500, message: err.message })
        })
    },
    do_detail(req, res) {
        const { mv_id } = req.query
        const SQL = `SELECT mv.mv_id,mv.mv_name,mv.play_count,mv.click_count,mv.public_time,mv.cover_url,mv.length,mv.size,
JSON_ARRAYAGG(JSON_OBJECT('singer_id', singers.singer_id,'singer_name', singers.singer_name)) singers FROM mv
JOIN mv_singer ON mv_singer.mv_id = mv.mv_id
JOIN singers ON mv_singer.singer_id = singers.singer_id
WHERE mv.mv_id=? GROUP BY mv.mv_id;`
        query(SQL, [mv_id])
            .then(results => {
                compound(results, 'img_url')
                if (results.length)
                    res.send({
                        code: 200,
                        data: {
                            mv: results[0]
                        },
                        message: "获取成功"
                    })
                else
                    res.status(404).send({
                        code: 404,
                        message: "暂无该MV"
                    })
            })
            .catch(err => {
                res.status(500).send({
                    code: 500,
                    message: err.message
                })
            })
    }
}
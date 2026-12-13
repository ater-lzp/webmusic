/*
 * @Author: zyl
 * @Date: 2024-05-26 21:21:19
 * @LastEditors: zyllin 1210928465@qq.com
 * @LastEditTime: 2024-06-11 16:42:30
 * @FilePath: \final-project_2024\2024上半学期期末项目\项目源码\server\control\front\singer.js
 */
/**
 * @Author: ater
 * @Date: 2024/5/21 00:28:57
 * @LastEditors: ater
 * @LastEditTime: 2024/5/21 01:03:11
 * Description: 歌手模块
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
const query = require('../../module/dbutil')
const { join } = require('../../public/js/join')
const { paging } = require("../../public/js/paging")

module.exports = {
    do_categories(req, res) {
        const SQL = `select * from singer_categories`
        query(SQL, [])
            .then(results => {
                res.send({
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
    },
    do_singer_list(req, res) {
        const { category_id, current, limit } = req.query
        const SQL = `SELECT singers.singer_id,singers.singer_name,singers.avatar_url FROM singer_categories 
        LEFT JOIN singers ON singers.category_id = singer_categories.category_id
        WHERE singers.category_id = ? ORDER BY singers.follow_count DESC LIMIT ?,?;`
        query(SQL, [Number(category_id), paging(current, limit), Number(limit)])
            .then(results => {
                join(results, 'avatar_url', '/images')
                res.send({
                    code: 200,
                    data: {
                        singers: results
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
    do_info(req, res) {
        const { singer_id } = req.query
        const SQL = `select * from singers where singer_id=?;`
        query(SQL, [Number(singer_id)])
            .then(results => {
                join(results, 'avatar_url', '/images')
                res.send({
                    code: 200,
                    data: results[0],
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
        const SQL = `SELECT count(singers.category_id) total FROM singers 
        JOIN singer_categories ON singer_categories.category_id =  singers.category_id
        WHERE singers.category_id = ?;`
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
    do_music_total(req, res) {
        let { singer_id } = req.query
        const sql = 'select count(*) as total from music_singer where singer_id=?;'
        query(sql, [singer_id]).then(result => {
            res.send({
                code: 200,
                data: result[0],
                message: '获取成功'
            })
        }).catch(err => {
            res.status(500).send({ code: 500, message: err.message })

        })
    },
    do_mv_total(req, res) {
        let { singer_id } = req.query
        const sql = 'select count(*) as total from mv_singer where singer_id=?;'
        query(sql, [singer_id]).then(result => {
            res.send({
                code: 200,
                data: result[0],
                message: '获取成功'
            })
        }).catch(err => {
            res.status(500).send({ code: 500, message: err.message })

        })
    },
    do_album_total(req, res) {
        let { singer_id } = req.query
        const sql = 'select count(*) as total from albums where singer_id=?;'
        query(sql, [singer_id]).then(result => {
            res.send({
                code: 200,
                data: result[0],
                message: '获取成功'
            })
        }).catch(err => {
            res.status(500).send({ code: 500, message: err.message })

        })
    },
    do_singer(req, res) {
        query('SELECT singer_id,singer_name FROM singers;').then(result => {
            res.send({
                code: 200,
                data: { singers: result },
                message: '获取成功'
            })
        }).catch(err => {
            res.status(500).send({ code: 500, message: err.message })

        })
    },
    do_album(req, res) {
        query('SELECT album_id,album_name FROM albums;').then(result => {
            res.send({
                code: 200,
                data: { albums: result },
                message: '获取成功'
            })
        }).catch(err => {
            res.status(500).send({ code: 500, message: err.message })

        })
    }
}
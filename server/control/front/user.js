/**
 * @Author: ater
 * @Date: 2024/5/19 14:20:35
 * @LastEditors: ater
 * @LastEditTime: 2024/5/20 12:25:20
 * Description: 用户模块
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
const { serverConfig: { public_host, port } } = require("../../config")
const query = require('../../module/dbutil')
const { compound } = require("../../public/js/compound")
const { join } = require('../../public/js/join')
const { paging } = require("../../public/js/paging")
const { searchToken } = require("../../public/js/searchToken")
const jwt = require('jsonwebtoken')
const path = require('path')
const fs = require('fs')
// 定义密钥
const secretKey = 'IMISSYOU'
const tokenArray = []
module.exports = {
    tokenArray,
    // 登录
    do_login(req, res) {
        const body = req.body
        const SQL = `select user_id,user_name,email,avatar_url,reg_time,age,gender from users where (user_id=? or user_name=? or email=?)and BINARY password=? and state=1 and role='user'`
        query(SQL, [body.user_id ? body.user_id : null, body.user_name ? body.user_name : null, body.email ? body.email : null, body.password])
            .then(results => {
                // 用户对象
                if (results.length) {
                    const userInfo = { ...results[0] }
                    const token = 'Bearer ' + jwt.sign(userInfo, secretKey, { expiresIn: "168h", algorithm: 'HS256' }) //expiresIn设置token失效时间
                    const index = searchToken(body, tokenArray)
                    if (index == -1)
                        tokenArray.push(token) //添加token
                    else
                        tokenArray[index] = token //替换为新token
                    res.send({
                        code: 200,
                        token,
                        user_id: userInfo.user_id,
                        message: "登录成功"
                    })
                } else
                    res.status(400).send({
                        code: 400,
                        message: "账号或者密码错误"
                    })
            })
    },
    // 注册
    async do_signup(req, res) {
        const { user_name, password } = req.body
        const SQL = `insert into users(user_id, user_name,password,reg_time,role,state)values(?,?,?,?,?,?);`
        const results = await query("select * from users where user_name=? and role='user';", [user_name])
        if (!results.length) {
            query(SQL, [null, user_name, password, Date.now(), 'user', 1])
                .then(results => {
                    if (results.affectedRows) {
                        res.status(200).send({
                            code: 200,
                            message: "注册成功"
                        })
                    } else {
                        res.status(400).send({
                            code: 400,
                            message: "参数类型错误"
                        })
                    }
                })
                .catch(err => {
                    res.status(500).send({
                        code: 500,
                        message: err.message
                    })
                })
        }
        else res.status(409).send({
            code: 409,
            message: "用户名已存在"
        })
    },
    // 查看用户信息
    do_info(req, res) {
        const { user_id, role } = req.query
        const SQL = `select user_id,user_name,email,avatar_url,age,gender,reg_time from users where user_id=? and role=?;`
        query(SQL, [user_id, role])
            .then(results => {
                if (results.length) {
                    results[0].avatar_url = `http://${public_host}:${port}/images/${results[0].avatar_url}`
                    res.send({
                        code: 200,
                        data: { ...results[0] },
                        message: '获取成功'
                    })
                }
                else
                    res.status(404).send({
                        code: 404,
                        message: '该用户不存在'
                    })
            })
            .catch(err => {
                res.status(500).send({
                    code: 500,
                    message: err.message
                })
            })
    },

    // 修改用户信息
    async do_update_info(req, res) {
        const { user_id } = req.query
        const { user_name, email, age, gender } = req.body
        const avatar_url = req.file ? req.file.filename : null //是否修改图片
        if (avatar_url) { //如果修改图片，则删除旧图片
            const avatarName = await query('select avatar_url from users where user_id=?;', [Number(user_id)])
            if (avatarName[0].avatar_url) fs.rm(path.join(__dirname, `../../public/images/${avatarName[0].avatar_url}`), err => {
                if (err) return res.status(500).send({ code: 500, message: err.message })
            })
        }
        const SQL = `update users set user_name=?,email=?,${avatar_url ? 'avatar_url=?,' : ''}age=?,gender=? where user_id=?;` //如果修改图片则更新图片地址，否则不变
        const values = avatar_url ? [user_name, email, avatar_url, Number(age), gender, Number(user_id)] : [user_name, email, Number(age), gender, Number(user_id)]
        query(SQL, values)
            .then(results => {
                if (results.affectedRows)
                    res.send({
                        code: 200,
                        message: '修改成功'
                    })
                else
                    res.status(404).send({
                        code: 404,
                        message: '用户不存在'
                    })
            })
            .catch(err => {
                res.status(500).send({
                    code: 500,
                    message: err.message
                })
            })
    },

    // 修改用户密码
    async do_update_password(req, res) {
        const { user_id } = req.query
        const { old_password, new_password } = req.body
        const SQL = 'update users set password=? where user_id=?;'
        const results = await query(`select * from users where user_id=? and password=?;`, [Number(user_id), old_password])
        if (results.length) {
            query(SQL, [new_password, user_id])
                .then(results => {
                    if (results.affectedRows) {
                        // 移除token
                        tokenArray.splice(searchToken(req.auth, tokenArray), 1)
                        res.send({
                            code: 200,
                            message: '修改成功'
                        })
                    } else res.status(400).send({
                        code: 400,
                        message: '该密码不合法'
                    })
                })
                .catch(err => {
                    res.status(500).send({
                        code: 500,
                        message: err.message
                    })
                })
        } else res.status(400).send({
            code: 400,
            message: '原密码错误'
        })
    },


    // 查询用户收藏歌曲
    do_music(req, res) {
        const { user_id, current, limit } = req.query
        const SQL = `SELECT musics.music_id,musics.music_name,musics.length,musics.album_id,albums.album_name,musics.img_url,
        musics.play_count,musics.click_count,musics.public_time,musics.size,
        JSON_ARRAYAGG(JSON_OBJECT('singer_id', singers.singer_id,'singer_name', singers.singer_name)) as singers FROM collections 
        JOIN musics ON collections.music_id = musics.music_id
        JOIN albums ON albums.album_id = musics.album_id
        JOIN music_singer ON music_singer.music_id = musics.music_id
        JOIN singers ON singers.singer_id = music_singer.singer_id
        WHERE collections.user_id = ? GROUP BY musics.music_id ,collections.collect_time ORDER BY collections.collect_time DESC LIMIT ?,?;`
        query(SQL, [Number(user_id), paging(current, limit), Number(limit)])
            .then(results => {
                compound(results, 'img_url')
                res.send({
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

    //获取用户收藏歌曲的总数
    do_music_total(req, res) {
        const { user_id } = req.query
        const SQL = `SELECT count(music_id)as total from collections WHERE user_id = ?;`
        query(SQL, [Number(user_id)])
            .then(results => {
                console.log(results);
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
    // 查询用户收藏歌单
    do_playlist(req, res) {
        const { user_id, current, limit } = req.query
        const SQL = `select playlists.playlist_id,playlists.playlist_name,playlists.create_time,playlists.cover_url,playlists.collect_count from collections 
        INNER JOIN playlists ON playlists.playlist_id = collections.playlist_id
        WHERE collections.user_id=? order by collections.collect_time DESC limit ?,?;`
        query(SQL, [Number(user_id), paging(current, limit), Number(limit)])
            .then(results => {
                join(results, 'cover_url', '/images')
                res.send({
                    code: 200,
                    data: {
                        playlists: results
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
    // 查询用户收藏mv
    do_mv(req, res) {
        const { user_id, current, limit } = req.query
        const SQL = `SELECT mv.mv_id,mv.mv_name ,mv.play_count,mv.click_count,mv.public_time,mv.cover_url,mv.length,mv.size,
        JSON_ARRAYAGG(JSON_OBJECT('singer_id', singers.singer_id,'singer_name', singers.singer_name)) as singers FROM collections 
        JOIN mv ON collections.mv_id = mv.mv_id
        JOIN mv_singer ON mv_singer.mv_id = mv.mv_id
        JOIN singers ON singers.singer_id = mv_singer.singer_id
        WHERE collections.user_id = ? GROUP BY mv.mv_id ,collections.collect_time ORDER BY collections.collect_time DESC LIMIT ?,?;`
        query(SQL, [Number(user_id), paging(current, limit), Number(limit)])
            .then(results => {
                join(results, 'cover_url', '/images')
                res.send({
                    code: 200,
                    data: {
                        mvs: results
                    },
                    message: '获取成功'
                })
            })
            .catch(err => {
                res.status(500).send({
                    code: 500,
                    message: err.message
                })
            })
    },

    // //获取用户收藏歌单的总数
    do_playlist_total(req, res) {
        const { user_id } = req.query
        const SQL = `SELECT count(playlist_id)as total from collections WHERE user_id = ?;`
        query(SQL, [Number(user_id)])
            .then(results => {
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
    // //获取用户收藏mv的总数
    do_mv_total(req, res) {
        const { user_id } = req.query
        const SQL = `SELECT count(mv_id)as total from collections WHERE user_id = ?;`
        query(SQL, [Number(user_id)])
            .then(results => {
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


    // 查询用户音乐历史记录
    do_music_history(req, res) {
        const { user_id, current, limit } = req.query
        const SQL = `SELECT musics.music_id,musics.music_name,musics.length,musics.album_id,albums.album_name,musics.img_url,
        musics.play_count,musics.click_count,musics.public_time,musics.size,
        JSON_ARRAYAGG(JSON_OBJECT('singer_id', singers.singer_id,'singer_name', singers.singer_name)) as singers FROM playhistory 
        JOIN musics ON musics.music_id = playhistory.music_id
        JOIN albums ON musics.album_id = albums.album_id
        JOIN music_singer ON music_singer.music_id = musics.music_id
        JOIN singers ON singers.singer_id = music_singer.singer_id 
        WHERE playhistory.user_id = ? GROUP BY musics.music_id,playhistory.history_id ORDER BY playhistory.date DESC limit ?,?;`
        query(SQL, [Number(user_id), paging(current, limit), Number(limit)])
            .then(results => {
                compound(results, 'img_url')
                res.send({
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


    // 查询用户mv历史记录
    do_mv_history(req, res) {
        const { user_id, current, limit } = req.query
        const SQL = `SELECT mv.mv_id,mv.mv_name,mv.play_count,mv.click_count,mv.public_time,mv.cover_url,mv.length,mv.size,
        JSON_ARRAYAGG(JSON_OBJECT('singer_id', singers.singer_id,'singer_name', singers.singer_name)) as singers FROM playhistory  
        JOIN mv ON mv.mv_id = playhistory.mv_id 
        JOIN mv_singer ON mv.mv_id = mv_singer.mv_id 
        JOIN singers ON mv_singer.singer_id = singers.singer_id 
        WHERE playhistory.user_id = ? GROUP BY mv.mv_id,playhistory.history_id ORDER BY playhistory.date DESC limit ?,?;`
        query(SQL, [Number(user_id), paging(current, limit), Number(limit)])
            .then(results => {
                compound(results, 'cover_url')
                res.send({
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
    // 查询用户创建的歌单
    do_user_playlist(req, res) {
        const { user_id, current, limit } = req.query
        const SQL = `SELECT playlists.playlist_id,playlists.playlist_name,playlists.create_time,playlists.cover_url,playlists.collect_count FROM playlists
        WHERE playlists.user_id=? ORDER BY playlists.create_time DESC limit ?,?;`
        query(SQL, [Number(user_id), paging(current, limit), Number(limit)])
            .then(results => {
                join(results, 'cover_url', '/images')
                res.send({
                    code: 200,
                    data: {
                        playlists: results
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
    // 收藏歌单
    async do_collect_playlist(req, res) {
        const { user_id, playlist_id } = req.query
        const sql = `insert into collections values (?,?,?,?,?,?)`
        try {
            const result = await query(`select * from collections where user_id=? and playlist_id=?`, [user_id, playlist_id])
            if (result.length) {
                res.status(400).send({
                    code: 400,
                    message: "已被收藏，请勿重复收藏"
                })
                return
            }
        } catch (err) {
            res.status(500).send({
                code: 500,
                message: err.message
            })
            return
        }
        query(sql, [null, Number(user_id), null, Number(playlist_id), null, Date.now()])
            .then(result => {
                if (result.affectedRows) {
                    res.send({
                        code: 200,
                        message: '收藏成功'
                    })
                    query('update playlists set collect_count= collect_count+1 where playlist_id=?', [Number(playlist_id)])
                } else {
                    res.status(400).send({ code: 400, message: '收藏失败' })
                }
            })
            .catch(err => res.status(500).send({
                code: 500,
                message: err.message
            }))
    },
    // 收藏音乐
    async do_collect_music(req, res) {
        const { user_id, music_id } = req.query
        try {
            const result = await query(`select * from collections where user_id=? and music_id=?`, [user_id, music_id])
            if (result.length) {
                res.status(400).send({
                    code: 400,
                    message: "已被收藏，请勿重复收藏"
                })
                return
            }
        } catch (err) {
            res.status(500).send({
                code: 500,
                message: err.message
            })
            return
        }
        const sql = `insert into collections values (?,?,?,?,?,?)`
        query(sql, [null, Number(user_id), Number(music_id), null, null, Date.now()])
            .then(result => {
                if (result.affectedRows) {
                    res.send({
                        code: 200,
                        message: '收藏成功'
                    })
                } else {
                    res.status(400).send({ code: 400, message: '收藏失败' })
                }
            })
            .catch(err => res.status(500).send({
                code: 500,
                message: err.message
            }))
    },
    // 收藏mv
    async do_collect_mv(req, res) {
        const { user_id, mv_id } = req.query
        try {
            const result = await query(`select * from collections where user_id=? and mv_id=?`, [user_id, mv_id])
            if (result.length) {
                res.status(400).send({
                    code: 400,
                    message: "已被收藏，请勿重复收藏"
                })
                return
            }
        } catch (err) {
            res.status(500).send({
                code: 500,
                message: err.message
            })
            return
        }
        const sql = `insert into collections values (?,?,?,?,?,?)`
        query(sql, [null, Number(user_id), null, null, mv_id, Date.now()])
            .then(result => {
                if (result.affectedRows) {
                    res.send({
                        code: 200,
                        message: '收藏成功'
                    })
                } else {
                    res.status(400).send({ code: 400, message: '收藏失败' })
                }
            })
            .catch(err => res.status(500).send({
                code: 500,
                message: err.message
            }))
    },
    // 取消收藏歌单
    do_del_playlist(req, res) {
        const { user_id, playlist_id } = req.query
        const sql = `delete from collections where user_id=? and playlist_id=?`
        query(sql, [Number(user_id), Number(playlist_id)])
            .then(result => {
                if (result.affectedRows) {
                    res.send({
                        code: 200,
                        message: '取消收藏成功'
                    })
                    query('update playlists set collect_count= collect_count-1 where playlist_id=?', [Number(playlist_id)])
                } else {
                    res.status(400).send({ code: 400, message: '取消收藏失败' })
                }
            })
            .catch(err => res.status(500).send({
                code: 500,
                message: err.message
            }))
    },
    // 取消收藏音乐
    do_del_music(req, res) {
        const { user_id, music_id } = req.query
        const sql = `delete from collections where user_id=? and music_id=?`
        query(sql, [Number(user_id), Number(music_id)])
            .then(result => {
                if (result.affectedRows) {
                    res.send({
                        code: 200,
                        message: '取消收藏成功'
                    })
                } else {
                    res.status(400).send({ code: 400, message: '取消收藏失败' })
                }
            })
            .catch(err => res.status(500).send({
                code: 500,
                message: err.message
            }))
    },
    // 取消收藏mv 
    do_del_mv(req, res) {
        const { user_id, mv_id } = req.query
        const sql = `delete from collections where user_id=? and mv_id=?`
        query(sql, [Number(user_id), Number(mv_id)])
            .then(result => {
                if (result.affectedRows) {
                    res.send({
                        code: 200,
                        message: '取消收藏成功'
                    })
                } else {
                    res.status(400).send({ code: 400, message: '取消收藏失败' })
                }
            })
            .catch(err => res.status(500).send({
                code: 500,
                message: err.message
            }))
    },
    do_music_state(req, res) {
        const { user_id, music_id } = req.query
        const sql = `select * from collections where user_id=? and music_id=?`
        query(sql, [user_id, music_id])
            .then(result => {
                if (result.length) {
                    res.send({
                        code: 200,
                        data: { is_collect: true },
                        message: '获取成功'
                    })
                } else res.send({
                    code: 200,
                    data: { is_collect: false },
                    message: '获取成功'
                })
            })
            .catch(err => res.status(500).send({
                code: 500,
                message: err.message
            }))
    },
    do_playlist_state(req, res) {
        const { user_id, playlist_id } = req.query
        const sql = `select * from collections where user_id=? and playlist_id=?`
        query(sql, [user_id, playlist_id])
            .then(result => {
                if (result.length) {
                    res.send({
                        code: 200,
                        data: { is_collect: true },
                        message: '获取成功'
                    })
                } else res.send({
                    code: 200,
                    data: { is_collect: false },
                    message: '获取成功'
                })
            })
            .catch(err => res.status(500).send({
                code: 500,
                message: err.message
            }))
    },
    do_mv_state(req, res) {
        const { user_id, mv_id } = req.query
        const sql = `select * from collections where user_id=? and mv_id=?`
        query(sql, [user_id, mv_id])
            .then(result => {
                if (result.length) {
                    res.send({
                        code: 200,
                        data: { is_collect: true },
                        message: '获取成功'
                    })
                } else res.send({
                    code: 200,
                    data: { is_collect: false },
                    message: '获取成功'
                })
            })
            .catch(err => res.status(500).send({
                code: 500,
                message: err.message
            }))
    },
    // 将mv添加到播放历史
    async do_add_mv_history(req, res) {
        const { user_id, mv_id } = req.query
        try {
            const sql = `select * from playhistory where user_id=? and mv_id=?;`
            const result = await query(sql, [user_id, mv_id])
            if (result.length) {
                try {
                    await query('update mv set play_count=play_count+1 where mv_id=?;', [Number(mv_id)])
                    const result = await query('update playhistory set date=? where user_id=? and mv_id=?;', [Date.now(), user_id, mv_id])
                    if (result.affectedRows) {
                        res.send({
                            code: 200,
                            message: '加入播放列表成功'
                        })
                    } else {
                        res.status(400).send({ code: 400, message: '加入播放列表失败' })
                    }
                    return
                } catch (error) {
                    res.status(500).send({
                        code: 500,
                        message: error.message
                    })
                    return
                }
            }
        } catch (error) {
            res.status(500).send({
                code: 500,
                message: error.message
            })
            return
        }
        try {
            const sql = `insert into playhistory values (?,?,?,?,?); `
            const result = await query(sql, [null, user_id, null, mv_id, Date.now()])
            if (result.affectedRows) {
                res.send({
                    code: 200,
                    message: '添加播放历史成功'
                })
            } else {
                res.status(400).send({ code: 400, message: '添加播放历史失败' })
            }
        } catch (error) {
            res.send({
                code: 500,
                message: error.message
            })
        }
    },
    // 将音乐加入播放历史
    async do_add_music_history(req, res) {
        const { user_id, music_id } = req.query
        try {
            const sql = `select * from playhistory where user_id=? and music_id=?;`
            const result = await query(sql, [user_id, music_id])
            if (result.length) {
                try {
                    const result = await query('update playhistory set date=? where user_id=? and music_id=?;', [Date.now(), user_id, music_id])
                    if (result.affectedRows) {
                        res.send({
                            code: 200,
                            message: '加入播放列表成功'
                        })
                    } else {
                        res.status(400).send({ code: 400, message: '加入播放列表失败' })
                    }
                    return
                } catch (error) {
                    res.status(500).send({
                        code: 500,
                        message: error.message
                    })
                    return
                }
            }
        } catch (error) {
            res.status(500).send({
                code: 500,
                message: error.message
            })
            return
        }
        try {
            const sql = `insert into playhistory values (?,?,?,?,?); `
            const result = await query(sql, [null, user_id, music_id, null, Date.now()])
            if (result.affectedRows) {
                res.send({
                    code: 200,
                    message: '添加播放历史成功'
                })
            } else {
                res.status(400).send({ code: 400, message: '添加播放历史失败' })
            }
        } catch (error) {
            res.send({
                code: 500,
                message: error.message
            })
        }
    },
    // 将音乐添加至歌单
    async do_add_music_to_playlist(req, res) {
        const { music_id, playlist_id } = req.query
        try {
            const result = await query('select * from playlist_music where music_id=? and playlist_id=?', [music_id, playlist_id])
            if (result.length) {
                res.status(400).send({
                    code: 400,
                    message: "歌曲已存在该歌单"
                })
                return
            }
        } catch (error) {
            res.status(500).send({
                code: 500,
                message: error.message
            })
            return
        }
        try {
            const sql = `insert into playlist_music values(?,?); `
            const result = await query(sql, [playlist_id, music_id])
            if (result.affectedRows) {
                res.send({
                    code: 200,
                    message: '添加歌单成功'
                })
            } else {
                res.status(400).send({ code: 400, message: '添加歌单失败' })
            }
        } catch (error) {
            res.status(500).send({
                code: 500,
                message: error.message
            })
        }
    },
    ////歌曲播放历史 总数
    do_get_music_history_total(req, res) {
        const { user_id } = req.query
        const SQL = `select count(music_id) as total from playhistory where user_id=?;`
        query(SQL, [Number(user_id)])
            .then(results => {
                console.log(results);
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
    //mv播放历史 总数
    do_get_mv_history_total(req, res) {
        const { user_id } = req.query
        const SQL = `select count(mv_id) as total from playhistory where user_id=?;`
        query(SQL, [Number(user_id)])
            .then(results => {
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

    // 创建歌单
    async do_new_playlist(req, res) {
        const { playlist_name, desc, cover_url, category_id } = req.body
        const { user_id } = req.query
        const sql = `insert into playlists values (?,?,?,?,?,?,?,?,?);`
        query(sql, [null, playlist_name, user_id, Date.now(), cover_url, category_id, desc, 0, 0])
            .then(result => {
                if (result.affectedRows) {
                    res.send({
                        code: 200,
                        message: '创建歌单成功'
                    })
                } else {
                    res.status(400).send({ code: 400, message: '创建歌单失败' })
                }
            })
            .catch(err => res.status(500).send({
                code: 500,
                message: err.message
            }))
    },

    //用户关注歌手
    async do_collect_singer(req, res) {
        const { user_id, singer_id } = req.query
        try {
            const result = await query(`select * from user_singer where user_id=? and singer_id=?`, [user_id, singer_id])
            if (result.length) {
                res.status(400).send({
                    code: 400,
                    message: "已被关注，请勿重复关注"
                })
                return
            }
        } catch (err) {
            res.status(500).send({
                code: 500,
                message: err.message
            })
            return
        }
        const sql = `insert into user_singer values(?,?)`
        query(sql, [Number(user_id), Number(singer_id)])
            .then(result => {
                if (result.affectedRows) {
                    res.send({
                        code: 200,
                        message: '关注成功'
                    })
                } else {
                    res.status(400).send({ code: 400, message: '关注失败' })
                }
            })
            .catch(err => res.status(500).send({
                code: 500,
                message: err.message
            }))
    },
    //用户是否关注歌手
    do_singer_state(req, res) {
        const { user_id, singer_id } = req.query
        const sql = `select * from user_singer where user_id=? and singer_id=?`
        query(sql, [user_id, singer_id])
            .then(result => {
                if (result.length) {
                    res.send({
                        code: 200,
                        data: { is_collect: true },
                        message: '获取成功'
                    })
                } else res.send({
                    code: 200,
                    data: { is_collect: false },
                    message: '获取成功'
                })
            })
            .catch(err => res.status(500).send({
                code: 500,
                message: err.message
            }))
    },
    // 用户取消关注歌手    
    do_del_singer(req, res) {
        const { user_id, singer_id } = req.query
        const sql = `delete from user_singer where user_id=? and singer_id=?`
        query(sql, [Number(user_id), Number(singer_id)])
            .then(result => {
                if (result.affectedRows) {
                    res.send({
                        code: 200,
                        message: '取消关注成功'
                    })
                } else {
                    res.status(400).send({ code: 400, message: '取消关注失败' })
                }
            })
            .catch(err => res.status(500).send({
                code: 500,
                message: err.message
            }))
    },
    // 获取用户关注的歌手列表
    do_get_singer_list(req, res) {
        const { user_id, current, limit } = req.query
        const SQL = `select singers.singer_id,singers.singer_name,singers.avatar_url from user_singer
                    left join singers on 
                    user_singer.singer_id=singers.singer_id
                    where user_singer.user_id=? limit ?,?;`
        query(SQL, [Number(user_id), paging(current, limit), Number(limit)])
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
    // 获取用户关注的歌手列表 的总数
    do_get_singer_list_total(req, res) {
        const { user_id } = req.query
        const SQL = `select count(*) as total from user_singer where user_id=?;`
        query(SQL, [Number(user_id)])
            .then(results => {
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
    do_rm_playlist(req, res) {
        const { playlist_id } = req.query
        const SQL = `
        delete from collections where playlist_id=?;
        delete from user_playlist where playlist_id=?;
        delete from playlist_music where playlist_id=?;
        delete from playlists where playlist_id=?;
        `
        query(SQL, [Number(playlist_id), Number(playlist_id), Number(playlist_id), Number(playlist_id)])
            .then(results => {
                res.send({
                    code: 200,
                    message: "删除成功"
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

const query = require('../../module/dbutil')
const jwt = require('jsonwebtoken')
const { serverConfig: { public_host, port } } = require('../../config')
const { join } = require('../../public/js/join')

const { paging } = require('../../public/js/paging')
let tokenArray = {}
module.exports = {
    tokenArray,
    // 管理员登录
    do_login(req, res) {
        const body = req.body
        let sql = `select user_id,user_name,email,avatar_url,reg_time,age,gender from users where (user_id=? or user_name=? or email=?)and BINARY password=? and role='admin'`
        query(sql, [body.user_id ? body.user_id : null, body.user_name ? body.user_name : null, body.email ? body.email : null, body.password])
            .then(result => {
                if (result.length) {
                    let userinfo = { ...result[0] }
                    let token = 'Bearer ' + jwt.sign(userinfo, 'IMISSYOU', { expiresIn: '168h', algorithm: 'HS256' })
                    tokenArray.token = token
                    res.status(200).send({
                        code: 200,
                        message: '登录成功',
                        user_id: userinfo.user_id,
                        token
                    })
                } else {
                    res.status(400).send({
                        code: 400,
                        message: "账号或者密码错误"
                    })
                }
            })
            .catch(err => { res.status(500).send({ code: 500, message: err.message }) })
    },

    // 删除评论
    async do_del_comment(req, res) {
        let {  comment_id } = req.query
        try {
            const result = await query('delete from comments where comment_id=?;', [comment_id])
            if (!result.affectedRows) {
                return res.status(400).send({ code: 400, message: '删除评论失败' })
            }
        } catch (err) { return res.status(500).send({ code: 500, message1: err.message }) }
        try {
            await query('delete from comment_like where comment_id=?;', [comment_id])
            res.send({ code: 200, message: '已删除评论' })
        } catch (err) { res.status(500).send({ code: 500, message2: err.message }) }
    },

    //获取全部评论
    do_comment_list(req, res) {
        let sql = ` select comments.comment_id,users.user_id,users.user_name,users.avatar_url,
comments.content,comments.comment_time,comments.like_count from comments
LEFT JOIN users on comments.user_id=users.user_id
LEFT JOIN comment_like on  comments.comment_id=comment_like.comment_id limit ?,?`
        let { current, limit } = req.query
        query(sql, [paging(current, limit), Number(limit)])
            .then(results => {
                join(results, 'avatar_url', '/images', public_host, port, '')
                res.status(200).send({
                    code: 200,
                    data: { comments: results },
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
    //评论总数
    do_comment_total(req, res) {
        let sql = `select count(*) total from comments`
        query(sql, [])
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
    // 管理员信息
    async do_admin_info(req, res) {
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
    }
}
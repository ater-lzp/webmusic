const query = require('../../module/dbutil')
const { paging } = require('../../public/js/paging')
const { join } = require('../../public/js/join')
const { serverConfig: { public_host, port } } = require('../../config')
module.exports = {
    // 根据音乐id获取音乐评论
    do_music_id(req, res) {
        let { music_id, current, limit } = req.query
        let user_id = req.query.user_id ? req.query.user_id : 0
        let sql = `SELECT comments.comment_id, users.user_id, users.user_name, users.avatar_url, comments.music_id, comments.content, comments.comment_time, comments.like_count,
EXISTS(SELECT 1 FROM comment_like WHERE comment_like.comment_id = comments.comment_id AND comment_like.user_id =?) AS is_liked FROM comments
JOIN users ON comments.user_id = users.user_id
LEFT JOIN comment_like ON comments.comment_id = comment_like.comment_id AND comment_like.user_id = ?
WHERE  comments.music_id = ? ORDER BY comments.comment_time DESC, comments.like_count DESC LIMIT ?,?;`
        query(sql, [Number(user_id), Number(user_id), Number(music_id), paging(current, limit), Number(limit)]).then(results => {
            join(results, 'avatar_url', '/images', public_host, port, '')
            res.send({
                code: 200,
                data: {
                    comments: results
                },
                message: '获取成功'
            })
        }).catch(err => {
            console.log(err);
            res.status(500).send({ code: 500, message: err.message })
        })
    },
    // 根据mvid获取mv评论
    do_mv_id(req, res) {
        let { mv_id, current, limit } = req.query
        let user_id = req.query.user_id ? req.query.user_id : null
        let sql = `SELECT comments.comment_id, users.user_id, users.user_name, users.avatar_url, comments.mv_id, comments.content, comments.comment_time, comments.like_count,
EXISTS(SELECT 1 FROM comment_like WHERE comment_like.comment_id = comments.comment_id AND comment_like.user_id =?) AS is_liked FROM comments
JOIN users ON comments.user_id = users.user_id
LEFT JOIN comment_like ON comments.comment_id = comment_like.comment_id AND comment_like.user_id = ?
WHERE  comments.mv_id = ? ORDER BY comments.comment_time DESC, comments.like_count DESC LIMIT ?,?;`
        query(sql, [Number(user_id), Number(user_id), Number(mv_id), paging(current, limit), Number(limit)]).then(results => {
            join(results, 'avatar_url', '/images', public_host, port, '')
            res.send({
                code: 200,
                data: {
                    comments: results
                },
                message: '获取成功'
            })
        }).catch(err => {
            res.status(500).send({ code: 500, message: err.message })
        })
    },
    // 发布音乐评论
    do_publish_music(req, res) {
        let { user_id, music_id, content } = req.body
        let sql = `insert into comments values(?,?,?,?,?,?,?)`
        query(sql, [null, user_id, music_id, null, content, Date.now(), 0]).then(result => {
            if (result.affectedRows) {
                res.send({
                    code: 200,
                    message: '评论成功'
                })
            } else {
                res.status(400).send({ code: 400, message: '评论失败，参数类型错误' })
            }

        }).catch(err => {
            res.status(500).send({ code: 500, message: err.message })
        })
    },
    // 发布mv评论
    do_publish_mv(req, res) {
        let { user_id, mv_id, content } = req.body
        let sql = `insert into comments values(?,?,?,?,?,?,?)`
        query(sql, [null, user_id, null, mv_id, content, Date.now(), 0]).then(result => {
            if (result.affectedRows) {
                res.send({
                    code: 200,
                    message: '评论成功'
                })
            } else {
                res.status(400).send({ code: 400, message: '评论失败，参数类型错误' })
            }
        }).catch(err => {
            res.status(500).send({ code: 500, message: err.message })
        })
    },
    do_music_total(req, res) {
        const { music_id } = req.query
        const sql = `SELECT count(comment_id) total FROM comments WHERE music_id = ?;`
        query(sql, [music_id]).then(result => {
            res.send({
                code: 200,
                data: {
                    total: result[0].total
                },
                message: '获取成功'
            })
        }).catch(err => {
            res.status(500).send({ code: 500, message: err.message })
        })
    },
    do_mv_total(req, res) {
        const { mv_id } = req.query
        const sql = `SELECT count(comment_id) total FROM comments WHERE mv_id = ?;`
        query(sql, [mv_id]).then(result => {
            res.send({
                code: 200,
                data: {
                    total: result[0].total
                },
                message: '获取成功'
            })
        }).catch(err => {
            res.status(500).send({ code: 500, message: err.message })
        })
    },
    async do_add_like(req, res) {
        const { comment_id, user_id } = req.body
        const sql = `insert into comment_like values (?,?,?,?);`
        await query('update comments set like_count=like_count+1 where comment_id=?', [Number(comment_id)])
        query(sql, [null, comment_id, user_id, Date.now()]).then(result => {
            if (result.affectedRows) {
                res.send({ code: 200, message: '点赞成功' })
            } else {
                res.status(400).send({ code: 400, message: '点赞失败，参数类型错误' })
            }
        }).catch(err => {
            res.status(500).send({ code: 500, message: err.message })
        })
    },
    async do_rm_like(req, res) {
        const { comment_id, user_id } = req.body
        const sql = `delete from comment_like where comment_id=? and user_id=?;`
        await query('update comments set like_count=like_count-1 where comment_id=?', [Number(comment_id)])
        query(sql, [comment_id, user_id]).then(result => {
            if (result.affectedRows) {
                res.send({ code: 200, message: '已取消点赞' })
            } else {
                res.status(400).send({ code: 400, message: '取消点赞失败' })
            }
        }).catch(err => {
            res.status(500).send({ code: 500, message: err.message })
        })
    },
    async do_rm_comment(req, res) {
        const { comment_id, user_id } = req.body
        try {
            const result = await query('delete from comments where comment_id=?;', [comment_id])
            if (!result.affectedRows) {
                return res.status(400).send({ code: 400, message: '删除评论失败' })
            }
        } catch (err) { return res.status(500).send({ code: 500, message: err.message }) }
        try {
            await query('delete from comment_like where comment_id=?;', [comment_id])
            res.send({ code: 200, message: '已删除评论' })
        } catch (err) { res.status(500).send({ code: 500, message: err.message }) }
    }
}
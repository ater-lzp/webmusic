const query = require('../../module/dbutil')
const { join } = require('../../public/js/join')
const { paging } = require('../../public/js/paging')
const { serverConfig: { public_host, port } } = require('../../config')

module.exports = {
    //获取所有用户信息
    do_userinfo(req, res) {
        const { current, limit } = req.query
        let sql = 'select user_id,user_name,email,avatar_url,reg_time,age,gender,state from users where role="user" limit ?,?'
        query(sql, [paging(current, limit), Number(limit)])
            .then(result => {
                if (result.length) {
                    join(result, 'avatar_url', '/images', public_host, port, '')
                    res.status(200).send({
                        code: 200,
                        data: { users: result },
                        message: '获取成功'
                    })
                } else {
                    res.status(404).send({
                        code: 404,
                        message: '没有用户存在'
                    })
                }
            })
            .catch(err => {
                res.status(500).send({
                    code: 500,
                    message: err.message
                })
            })
    },

    //禁用用户
    do_disabled(req, res) {
        let { user_id } = req.query
        let sql = 'update users set state=0 where user_id=?'
        query(sql, [Number(user_id)])
            .then(result => {
                if (result.affectedRows) {
                    res.status(200).send({
                        code: 200,
                        message: '禁用成功'
                    })
                } else {
                    res.status(404).send({
                        code: 404,
                        message: "该用户不存在"
                    })
                }
            })
            .catch(err => {
                res.status(500).send({
                    code: 500,
                    message: err.message
                })
            })
    },
    // 取消禁用用户
    do_rm_disabled(req, res) {
        let { user_id } = req.query
        let sql = 'update users set state=1 where user_id=?'
        query(sql, [Number(user_id)])
            .then(result => {
                if (result.affectedRows) {
                    res.status(200).send({
                        code: 200,
                        message: '取消禁用成功'
                    })
                } else {
                    res.status(404).send({
                        code: 404,
                        message: "该用户不存在"
                    })
                }
            })
            .catch(err => {
                res.status(500).send({
                    code: 500,
                    message: err.message
                })
            })
    },
    // 获取用户的总数
    do_total(req, res) {
        let sql = 'select count(role) total from users where role="user" GROUP BY role '
        query(sql, [])
            .then(result => {
                if (result) {
                    res.status(200).send({
                        code: 200,
                        data: result[0],
                        message: '获取成功'
                    })
                } else {
                    res.status(404).send({
                        code: 404,
                        message: "没有用户"
                    })
                }
            })
            .catch(err => {
                res.status(500).send({
                    code: 500,
                    message: err.message
                })
            })
    },
    do_type_total(req, res) {
        let sql
        const { type } = req.query
        switch (type) {
            case 'gender':
                sql = `SELECT
  SUM(CASE WHEN gender = '男' THEN 1 ELSE 0 END) AS '男',
  SUM(CASE WHEN gender = '女' THEN 1 ELSE 0 END) AS '女'
FROM users;`
                break;
            case 'age':
                sql = `SELECT
  SUM(CASE WHEN age BETWEEN 0 AND 11 THEN 1 ELSE 0 END) AS '0-11岁',
  SUM(CASE WHEN age BETWEEN 12 AND 20 THEN 1 ELSE 0 END) AS '12-20岁',
  SUM(CASE WHEN age BETWEEN 21 AND 60 THEN 1 ELSE 0 END) AS '21-60岁',
  SUM(CASE WHEN age >= 60 THEN 1 ELSE 0 END) AS '60岁以上'
FROM users;`
                break;
            case 'state':
                sql = `SELECT
  SUM(CASE WHEN state = 1 THEN 1 ELSE 0 END) AS '正常',
  SUM(CASE WHEN state = 0 THEN 1 ELSE 0 END) AS '禁用中'
FROM users;`
                break;
            default:
                res.status(400).send({
                    message: '参数错误',
                    code: 400
                })
                return;
        }
        query(sql, [])
            .then(result => {
                if (result) {
                    res.status(200).send({
                        code: 200,
                        data: { totals: result[0] },
                        message: '获取成功'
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
}
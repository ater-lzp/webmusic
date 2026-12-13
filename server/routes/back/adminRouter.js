const express = require('express')
const router = express.Router()
const { expressjwt } = require('express-jwt')
const {tokenArray} =require('../../control/back/admin')
const { do_login, do_del_comment,do_admin_info,do_comment_list,do_comment_total} = require('../../control/back/admin')

function jwt(req, res, next) {
    if (tokenArray.token == req.header("Authorization")) {
        next()
        return
    }
    res.status(401).send({
        code: 401,
        message: '无效token'
    })
}

// 管理员登录
router.post('/login', do_login)

router.use(expressjwt({ secret: 'IMISSYOU', algorithms: ['HS256'] }))

//管理员删除评论
router.delete('/del_comment',jwt,do_del_comment)

// 获取全部评论
router.get('/comment_list',jwt,do_comment_list)

// 获取评论总数
router.get('/comment_total',jwt,do_comment_total)

// 获取管理员信息
router.get('/admin_info',jwt,do_admin_info)

router.use((err, req, res, next) => {
    switch (err.message) {
        case 'jwt malformed':
            //token 格式错误
            res.status(401).send({
                code: 401,
                message: 'token 格式错误'
            })
            break;
        case 'invalid signature':
        case 'invalid token':
            //无效token
            res.status(401).send({
                code: 401,
                message: '无效token'
            })
            break;
        case 'No authorization token was found':
            res.status(401).send({
                code: 401,
                message: '未携带token'
            })
            break;
        case 'File too large':
            res.status(401).send({
                code: 401,
                message: '图片超过4MB'
            })
            break;
        default:
            res.status(500).send({
                code: 500,
                message: err.message
            })
    }
})
module.exports = router
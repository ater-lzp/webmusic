const express = require('express')
const router = express.Router()
const { expressjwt } = require('express-jwt')
const { tokenArray } = require('../../control/back/admin')

const { do_userinfo, do_disabled, do_rm_disabled, do_total, do_type_total } = require('../../control/back/user')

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

router.use(expressjwt({ secret: 'IMISSYOU', algorithms: ['HS256'] }))

// 获取全部的用户信息
router.get('/userinfo', jwt, do_userinfo)
// 获取用户的总数
router.get('/total', jwt, do_total)
//禁用用户
router.post('/disabled', jwt, do_disabled)
// 取消禁用消息
router.post('/rm_disabled', jwt, do_rm_disabled)

router.get('/type_total', jwt, do_type_total)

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
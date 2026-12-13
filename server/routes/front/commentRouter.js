const express = require("express")
const router = express.Router()
const { expressjwt } = require("express-jwt")
const { tokenArray } = require('../../control/front/user')
const { do_music_id, do_mv_id, do_publish_music, do_publish_mv, do_music_total, do_mv_total, do_add_like, do_rm_like, do_rm_comment } = require('../../control/front/comment')
function jwt(req, res, next) {
    if (req.auth.user_id == req.body.user_id) { //判断是否使用他人token
        for (const token of tokenArray) {
            if (token == req.header("Authorization")) {
                next()
                return
            }
        }
        res.status(401).send({
            code: 401,
            message: "无效token"
        })
    } else res.status(401).send({
        code: 401,
        message: '无效token'
    })
}

router.get("/music_id", do_music_id)

router.get("/mv_id", do_mv_id)

router.get("/music_total", do_music_total)

router.get("/mv_total", do_mv_total)

router.use(expressjwt({ secret: 'IMISSYOU', algorithms: ['HS256'] }))

router.post("/publish_music", jwt, do_publish_music)

router.post("/publish_mv", jwt, do_publish_mv)

router.post("/like", jwt, do_add_like)

router.delete("/like", jwt, do_rm_like)

router.delete("/comment", jwt, do_rm_comment)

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
        default:
            res.status(401).send({
                code: 401,
                message: err.message
            })
    }
})
module.exports = router
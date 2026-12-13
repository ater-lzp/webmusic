/*
 * @Author: zyl
 * @Date: 2024-06-22 20:41:41
 * @LastEditors: zyllin 1210928465@qq.com
 * @LastEditTime: 2024-06-25 10:05:44
 * @FilePath: \final-project_2024\2024上半学期期末项目\项目源码\server\routes\back\musicRouter.js
 */
const express = require('express')
const router = express.Router()
const { expressjwt } = require('express-jwt')
const { tokenArray } = require('../../control/back/admin')

const { do_update, do_upload, do_del, do_list, do_total,do_singers,do_albums,do_mv_total } = require('../../control/back/music')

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
//上传音乐
router.post('/upload', jwt, do_upload)

// 修改音乐
router.post('/update', jwt, do_update)

// 删除音乐
router.delete('/del', jwt, do_del)

// 获取所有音乐列表
router.get('/list', jwt, do_list)

// 获取音乐总数
router.get('/total', jwt, do_total)

// 获取mv总数
router.get('/mv_total', jwt, do_mv_total)

// 获取所有歌手
router.get('/singers', jwt, do_singers)

// 获取所有专辑
router.get('/albums', jwt, do_albums)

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
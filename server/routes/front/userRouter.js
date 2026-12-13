
/**
 * @Author: ater
 * @Date: 2024/5/16 00:31:59
 * @LastEditors: ater
 * @LastEditTime: 2024/5/19 14:20:50
 * Description: 用户路由
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
const express = require("express")
const router = express.Router()
const { expressjwt } = require('express-jwt')
const multer = require('multer');
const { tokenArray, do_login, do_signup, do_info, do_update_info, do_update_password, do_music, do_playlist, do_music_history, do_mv_history, do_user_playlist, do_collect_playlist, do_collect_music, do_del_playlist, do_del_music, do_collect_mv, do_del_mv, do_music_state, do_mv_state, do_playlist_state, do_mv, do_add_mv_history, do_add_music_history, do_add_music_to_playlist, do_new_playlist, do_music_total, do_playlist_total, do_mv_total, do_get_music_history_total, do_collect_singer, do_singer_state, do_del_singer, do_get_singer_list, do_get_singer_list_total,
    do_get_mv_history_total, do_rm_playlist } = require("../../control/front/user")
const path = require('path')

// 配置 multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './public/images'); // 指定文件保存的路径
    },
    filename: (req, file, cb) => {
        cb(null, `avatar_${Date.now()}${path.parse(file.originalname).ext}`); //avatar_ + 时间戳
    }
});
const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
        cb(null, true)
    } else cb(new Error("仅支持上传图片"))
}
const upload = multer({
    storage: storage,
    limits: { fieldSize: 4194304 }, //设置限制为4MB
    fileFilter
});

function jwt(req, res, next) {
    if (req.auth.user_id == req.query.user_id) { //判断是否使用他人token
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
// 登录
router.post("/login", do_login)

// 注册
router.post("/signup", do_signup)

router.use(expressjwt({ secret: 'IMISSYOU', algorithms: ['HS256'] }))

// 查看用户信息
router.get('/info', jwt, do_info)

// 修改用户信息
router.put('/update_info', jwt, upload.single('avatar'), do_update_info)

// 修改密码
router.put('/update_password', jwt, do_update_password)

// 获取用户收藏的音乐
router.get('/music', jwt, do_music)

//获取用户收藏歌曲的总数
router.get('/music_total', jwt, do_music_total)

// 获取用户收藏的歌单
router.get('/playlist', jwt, do_playlist)

// 获取用户收藏的mv
router.get('/mv', jwt, do_mv)

//获取用户收藏歌单的总数
router.get('/playlist_total', jwt, do_playlist_total)

//获取用户收藏歌单的总数
router.get('/mv_total', jwt, do_mv_total)

// 获取用户音乐的历史记录
router.get('/music_history', jwt, do_music_history)

// 获取用户mv的历史记录
router.get('/mv_history', jwt, do_mv_history)

// 获取用户创建的歌单
router.get('/user_playlist', jwt, do_user_playlist)

//用户收藏歌单 
router.post('/playlist', jwt, do_collect_playlist)

// 用户收藏歌曲
router.post('/music', jwt, do_collect_music)

// 用户收藏mv
router.post('/mv', jwt, do_collect_mv)

// 用户取消收藏歌单
router.delete('/playlist', jwt, do_del_playlist)

// 用户取消收藏音乐
router.delete('/music', jwt, do_del_music)

// 用户取消收藏mv
router.delete('/mv', jwt, do_del_mv)

// 用户是否收藏音乐
router.get('/music_state', jwt, do_music_state)

// 用户是否收藏歌单
router.get('/playlist_state', jwt, do_playlist_state)

// 用户是否收藏mv
router.get('/mv_state', jwt, do_mv_state)

//添加歌曲到播放历史 
router.post('/music_history', jwt, do_add_music_history)

// 添加mv至播放历史
router.post('/mv_history', jwt, do_add_mv_history)

//歌曲播放历史 总数
router.get('/music_history_total', jwt, do_get_music_history_total)

// mv播放历史 总数
router.get('/mv_history_total', jwt, do_get_mv_history_total)

// 添加歌曲至歌单
router.post('/music_playlist', jwt, do_add_music_to_playlist)

// 创建歌单
router.post('/new_playlist', jwt, do_new_playlist)

// 用户是否关注歌手
router.get('/singer_state', jwt, do_singer_state)

// 用户关注歌手
router.post('/singer', jwt, do_collect_singer)

// 用户取消关注歌手
router.delete('/singer', jwt, do_del_singer)

// 获取用户关注的歌手列表
router.get('/singer_list', jwt, do_get_singer_list)

// 获取用户关注的歌手列表 的总数
router.get('/singer_list_total', jwt, do_get_singer_list_total)

// 删除歌单
router.delete('/user_playlist', jwt, do_rm_playlist)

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
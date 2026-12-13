/**
 * @Author: zyl
 * Description: 首页路由
 */
const express = require("express")
const router = express.Router()
const { do_mv_list, do_hot_playlist, do_new_music, do_hot_list, do_new_list, do_improve_list, do_album_list } = require('../../control/front/home')

// 获取热门mv列表
router.get('/mv_list', do_mv_list)

// 获取热门歌单列表
router.get('/hot_playlist', do_hot_playlist)

// 获取最新歌曲列表
router.get('/new_music', do_new_music)

//获取热门歌曲排行榜
router.get('/hot_list', do_hot_list)

//获取热门新歌排行榜
router.get('/new_list', do_new_list)

//获取近期飙升歌曲排行榜排行榜
router.get('/improve_list', do_improve_list)

//获取轮播推荐专辑列表
router.get('/album_list', do_album_list)

module.exports = router
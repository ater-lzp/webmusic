/**
 * @Author: zyl
 * Description: 歌单路由
 */
const express = require("express")
const router = express.Router()
const { do_categories, do_playlist_list, do_info, do_total } = require('../../control/front/playlist')

// 根据歌单分类
router.get('/categories', do_categories)

// 根据分类id获取歌单列表
router.get('/playlist_list', do_playlist_list)

// 根据歌单id获取歌单详情信息
router.get('/info', do_info)

// 根据歌单分类id获取歌单总数
router.get('/total', do_total)

module.exports = router
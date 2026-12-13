/**
 * @Author: ater
 * @Date: 2024/5/18 18:31:54
 * @LastEditors: ater
 * @LastEditTime: 2024/5/18 18:31:54
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
const { do_categories, do_info, do_singer_list, do_total, do_music_total, do_album_total, do_mv_total } = require("../../control/front/singer")
const express = require("express")
const router = express.Router()
router.get("/categories", do_categories)
router.get("/singer_list", do_singer_list)
router.get("/info", do_info)
router.get("/total", do_total)

// 根据歌手id获取music总数
router.get('/music_total', do_music_total)

// 根据歌手id获取mv总数
router.get('/mv_total', do_mv_total)

// 根据歌手id获取album总数
router.get('/album_total', do_album_total)

module.exports = router
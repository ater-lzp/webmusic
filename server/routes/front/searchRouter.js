const express = require("express")
const router = express.Router()
const { do_singers, do_albums, do_mv, do_music, do_user, do_playlist, do_singers_total, do_albums_total, do_mv_total, do_music_total, do_user_total, do_playlist_total } = require('../../control/front/search')

//根据内容搜索歌手列表
router.get("/singers", do_singers)

//根据内容搜索专辑列表
router.get("/albums", do_albums)

// 根据内容搜索mv列表
router.get("/mv", do_mv)

//根据内容搜索歌曲列表
router.get("/music", do_music)

//根据内容搜索用户列表
router.get("/user", do_user)

//根据内容搜索歌单列表
router.get("/playlist", do_playlist)

//根据内容搜索歌手列表长度
router.get("/singers_total", do_singers_total)

//根据内容搜索专辑列表长度
router.get("/albums_total", do_albums_total)

// 根据内容搜索mv列表长度
router.get("/mv_total", do_mv_total)

//根据内容搜索歌曲列表长度
router.get("/music_total", do_music_total)

//根据内容搜索用户列表长度
router.get("/user_total", do_user_total)

//根据内容搜索歌单列表长度
router.get("/playlist_total", do_playlist_total)

module.exports = router
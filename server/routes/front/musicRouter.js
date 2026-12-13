/**
 * @Author: ater
 * @Date: 2024/5/18 18:31:48
 * @LastEditors: ater
 * @LastEditTime: 2024/5/18 18:31:48
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
const express = require("express")
const { do_music_url, do_lyrics_url, do_album_id, do_playlist_id, do_singer_id, do_detail, do_play_count,do_click_count } = require("../../control/front/music")
const router = express.Router()

router.get("/music_url", do_music_url)

router.get("/lyrics_url", do_lyrics_url)

router.get("/playlist_id", do_playlist_id)

router.get("/singer_id", do_singer_id)

router.get("/album_id", do_album_id)

router.get("/detail", do_detail)

router.post("/play_count", do_play_count)

router.post("/click_count", do_click_count)

module.exports = router
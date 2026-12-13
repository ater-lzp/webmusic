const express = require("express")
const router = express.Router()
const { do_album_list, do_album_info } = require('../../control/front/album')

router.get("/album_list", do_album_list)
router.get("/album_info", do_album_info)

module.exports = router
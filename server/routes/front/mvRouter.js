/**
 * @Author: ater
 * @Date: 2024/5/18 18:32:03
 * @LastEditors: ater
 * @LastEditTime: 2024/5/18 18:32:03
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
const express = require("express")
const router = express.Router()
const { do_categories, do_mv, do_mv_url, do_singer_mv, do_total, do_detail } = require('../../control/front/mv')

router.get("/categories", do_categories)

router.get("/mv", do_mv)

router.get("/mv_url", do_mv_url)

router.get("/singer_mv", do_singer_mv)

router.get("/total", do_total)

router.get("/detail", do_detail)

module.exports = router
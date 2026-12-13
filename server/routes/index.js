/**
 * @Author: ater
 * @Date: 2024/5/22 01:04:46
 * @LastEditors: ater
 * @LastEditTime: 2024/5/22 01:04:46
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
const index = require('../control/index')
const express = require('express')
const router = express.Router()
router.get('/', (req, res) => {
    index(req, res)
})
module.exports = router 

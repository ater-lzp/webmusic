/**
 * @Author: ater
 * @Date: 2024/6/18 23:43:49
 * @LastEditors: ater
 * @LastEditTime: 2024/6/18 23:43:49
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */

module.exports = {
    // 上传图片
    do_upload(req, res) {
        const filename = req.file.filename
        if (filename) {
            res.send({
                code: 200,
                data: { filename },
                message: "上传成功"
            })
        } else res.send({
            code: 400,
            message: "上传失败"
        })
    }
}
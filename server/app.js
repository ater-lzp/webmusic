/*
 * @Author: zyl
 * @Date: 2024-05-26 21:21:19
 * @LastEditors: zyllin 1210928465@qq.com
 * @LastEditTime: 2024-06-22 15:53:25
 * @FilePath: \final-project_2024\2024上半学期期末项目\项目源码\server\app.js
 */
/**
 * @Author: ater
 * @Date: 2024/5/16 00:11:43
 * @LastEditors: ater
 * @LastEditTime: 2024/5/16 00:11:43
 * Description: 音乐网站服务器
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
const path = require('path')
const cors = require('cors')
const { serverConfig: { host, port } } = require("./config")
const userRouter = require('./routes/front/userRouter.js')
const homeRouter = require('./routes/front/homeRouter.js')
const musicRouter = require("./routes/front/musicRouter.js")
const singerRouter = require("./routes/front/singerRouter.js")
const playlistRouter = require('./routes/front/playlistRouter.js')
const searchRouter = require('./routes/front/searchRouter.js')
const commentRouter = require('./routes/front/commentRouter.js')
const mvRouter = require('./routes/front/mvRouter.js')
const albumRouter = require('./routes/front/albumRouter.js')
const admin_userRouter = require('./routes/back/userRouter.js')
const adminRouter = require('./routes/back/adminRouter.js')
const admin_musicRouter = require('./routes/back/musicRouter.js')
const index = require('./routes/index.js')
const express = require('express')
const app = express()
app.use(express.urlencoded({ extended: true })) //挂载中间件解析urlencoded格式
    .use(express.json())
    .use(express.static('public')) //托管静态资源
    .set('view engine', 'ejs') //使用ejs
    .set('views', path.join(__dirname, 'views')) //设置视图根目录
    .use(cors()) //配置cors跨域
    .use(index)
    .use('/front/user', userRouter)
    .use('/front/home', homeRouter)
    .use('/front/music', musicRouter)
    .use('/front/singer', singerRouter)
    .use('/front/playlist', playlistRouter)
    .use('/front/search', searchRouter)
    .use('/front/comment', commentRouter)
    .use('/front/mv', mvRouter)
    .use('/front/album', albumRouter)
    .use('/back/user', admin_userRouter)
    .use('/back/admin', adminRouter)
    .use('/back/music', admin_musicRouter)
    .listen(port, host, () => {
        console.log(`this server running at http://${host}:${port}`);
    })

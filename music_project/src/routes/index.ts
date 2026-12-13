/*
 * @Author: zyl
 * @Date: 2024-05-14 22:13:56
 * @LastEditors: zyllin 1210928465@qq.com
 * @LastEditTime: 2024-06-15 21:04:10
 * @FilePath: \final-project_2024\2024上半学期期末项目\项目源码\music_project\src\routes\index.ts
 */
/**
 * @Author: ater
 * @Date: 2024/5/11 21:55:48
 * @LastEditors: ater
 * @LastEditTime: 2024/5/11 21:55:48
 * Description: 配置路由
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
import { createRouter, createWebHashHistory } from "vue-router";
// 路由规则
const routes = [
    {
        path: '/',
        redirect: '/home'
    },
    {
        path: '/home',
        component: () => import('../views/Home.vue'),
        children: [
            {
                path: '/home',
                component: () => import('../views/Home/Intro.vue')
            },
            {
                path: 'rank',
                component: () => import('../views/Home/Rank.vue')
            },
            {
                path: 'mv',
                component: () => import('../views/Home/Mv.vue')
            },
            {
                path: 'songsheet',
                component: () => import('../views/Home/SongSheet.vue')
            },
            {
                path: 'artist',
                component: () => import('../views/Home/Artist.vue')
            },
            {
                path: 'music_detail',
                component: () => import('../views/Home/Music_detail.vue')
            },
            {
                path: 'mv_detail',
                component: () => import('../views/Home/Mv_detail.vue')
            },
            {
                path: 'album_detail',
                component: () => import('../views/Home/Album_detail.vue')
            },
            {
                path: 'songsheetdetail',
                component: () => import('../views/Home/SongSheetDetail.vue')
            },
            {
                path: 'artistdetail',
                component: () => import('../views/Home/Artist_detail.vue')
            }
        ]
    }, {
        path: '/follow',
        component: () => import('../views/Follow.vue')
    }, {
        path: '/mymusic',
        component: () => import('../views/MyMusic.vue'),
        children: [
            {
                path: '',
                component: () => import('../views/MyMusic/MyLove.vue')
            },
            {
                path: 'collect',
                component: () => import('../views/MyMusic/MyLove.vue')
            }, {
                path: 'playhistory',
                component: () => import('../views/MyMusic/PlayHistory.vue')
            }, {
                path: 'createplaylist',
                component: () => import('../views/MyMusic/CreatePlaylist.vue')
            },
        ]
    }, {
        path: '/login',
        component: () => import('../views/Login.vue')
    }, {
        path: '/signup',
        component: () => import('../views/SignUp.vue')
    }, {
        path: "/search",
        component: () => import('../views/Search.vue')
    }, {
        path: "/setting",
        component: () => import('../views/Setting.vue')
    },
    {
        path: '/admin',
        component: () => import('../views/back/Admin.vue'),
    },
    {
        path: '/admin_home',
        component: () => import('../views/back/Home.vue'),
        children: [
            {
                path: '',
                component: () => import('../views/back/children/My.vue'),
            },
            {
                path: 'user_list',
                component: () => import('../views/back/children/User_list.vue'),
            },
            {
                path: 'panel_user',
                component: () => import('../views/back/children/Panel_user.vue'),
            },
            {
                path: 'music_list',
                component: () => import('../views/back/children/Music_list.vue'),
            },
            {
                path: 'add_music',
                component: () => import('../views/back/children/Add.music.vue'),
            },
            {
                path: 'comment_list',
                component: () => import('../views/back/children/Comment_list.vue'),
            },
            {
                path: 'about',
                component: () => import('../views/back/children/About.vue'),
            }
        ]
    },

]
// 创建路由实例
const router = createRouter({
    routes,
    history: createWebHashHistory() //按照模式导航
})
// 导出路由实例
export default router
/**
 * @Author: ater
 * @Date: 2024/5/28 20:32:49
 * @LastEditors: ater
 * @LastEditTime: 2024/5/29 14:17:42
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
import { music } from "../request";
/**
 * 歌曲排行接口
 */
export interface Rank {
    name: "hot" | "new" | "improve",
    title: '热门歌曲' | '热门新歌' | '近期飙升',
    data: {
        current: number,
        limit: number,
        list: music[]
    }
}

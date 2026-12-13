/**
 * @Author: ater
 * @Date: 2024/5/31 14:32:50
 * @LastEditors: ater
 * @LastEditTime: 2024/5/31 14:32:50
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
/**
 * 当歌曲、专辑等名字过长时，显示...
 * @param name 名字
 * @param limit 限制长度
 */
export const use_name_limit = (name: string, limit: number): string => {
    if (!name) return '未知'
    return name.length > limit ? `${name.slice(0, limit)}...` : name
}
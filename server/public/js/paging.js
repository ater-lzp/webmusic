/**
 * @Author: ater
 * @Date: 2024/5/19 16:26:05
 * @LastEditors: ater
 * @LastEditTime: 2024/5/19 16:26:05
 * Description: 分页，将current转为数据列表的条数
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
module.exports.paging = (current, limit) => {
    current--
    if (current) {
        current = current * limit
    }
    return current
}
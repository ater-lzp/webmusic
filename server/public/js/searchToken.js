/**
 * @Author: ater
 * @Date: 2024/5/20 10:38:07
 * @LastEditors: ater
 * @LastEditTime: 2024/5/20 10:38:07
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
const { verify } = require('jsonwebtoken')
const secretKey = 'IMISSYOU'
/**
 * 查找是否存在该token，有则弹出索引，没有则为-1
 * @param {Object} user 
 * @param {Array} arr 
 */

module.exports.searchToken = (user, arr) => {
    let index = -1
    if (arr.length) {
        for (const i in arr) {
            const token = (arr[i].split('Bearer '))[1]
            const user1 = verify(token, secretKey)
            const have = user1.user_id == user.user_id || user1.user_name == user.user_name || user1.email == user.email
            if (have) {
                index = i
                break
            }
        }
    }
    return index
}
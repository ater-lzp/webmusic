/**
 * @Author: ater
 * @Date: 2024/5/20 13:43:16
 * @LastEditors: ater
 * @LastEditTime: 2024/5/20 13:43:16
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */

const { staticServer: { host, port, root } } = require('../../config')

/**
 * 拼接地址
 * @param {Array} 查询到的对象数组 
 * @returns {array} 合并后的新数组
 */
function join(array, fileds, dir, HOST = host, PORT = port, ROOT = root) {
    array.forEach(obj => {
        obj[fileds] = `http://${HOST}:${PORT}${ROOT}${dir}/${obj[fileds]}`
    });
}
module.exports = {
    join
}
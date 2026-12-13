/**
 * @Author: ater
 * @Date: 2024/5/19 18:00:08
 * @LastEditors: ater
 * @LastEditTime: 2024/5/19 18:00:08
 * Description: 合成歌手与歌曲、mv的关联
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
const { join } = require('./join')
/**
 * 拼接以及将json转为对象
 * @param {Array} 查询到的对象数组 
 * @returns {array} 合并后的新数组
 */
function compound(array, fileds) {
    join(array, fileds, '/images')
    array.forEach(obj => {
        obj.singers = JSON.parse(obj.singers)
    });
}   

module.exports = {
    compound
}
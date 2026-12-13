/**
 * @Author: ater
 * @Date: 2024/5/16 00:12:09
 * @LastEditors: ater
 * @LastEditTime: 2024/5/16 00:12:09
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
const mysql = require('mysql')
const { dbConfig } = require("../config")
const pool = mysql.createPool(dbConfig)
/**
 * 执行SQL语句
 * @param {String} SQL 
 * @param {Array} values 
 * @returns Promise
 */
function query(SQL, values) {
    return new Promise((resolve, reject) => {
        pool.getConnection((err, conn) => {
            if (err) {
                reject(err)
                return
            }
            conn.query(SQL, values, (err, results) => {
                if (err) {
                    conn.release()
                    reject(err)
                    return
                }
                conn.release()
                resolve(results)
            })
        })
    })
}
module.exports = query
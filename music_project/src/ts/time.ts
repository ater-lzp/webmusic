/**
 * @Author: ater
 * @Date: 2024/5/28 12:16:31
 * @LastEditors: ater
 * @LastEditTime: 2024/5/29 14:17:39
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
/**
 * 补零
 * @param num 
 * @returns 
 */
function zreo(num: number): string {
    return num < 10 ? `0${num}` : `${num}`
}

/**
 * 格式时长
 * @param time 毫秒数 
 * @returns 标准时长
 */
export function format_time(time: number): string {
    const hours = Math.floor(time / (1000 * 60 * 60));
    const minutes = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((time % (1000 * 60)) / 1000);
    if (hours)
        return `${zreo(hours)}:${zreo(minutes)}:${zreo(seconds)}`
    else return `${zreo(minutes)}:${zreo(seconds)}`
}

/**
 * 格式日期
 * @param timestamp 时间戳
 * @returns 标准日期
 */
export function from_date(timestamp: number): string {
    if (typeof (timestamp) == 'number') {
        const date = new Date(timestamp)
        const year = date.getFullYear()
        const month = date.getMonth() + 1
        const day = date.getDate()
        return `${year}-${zreo(month)}-${zreo(day)}`
    } else return `1949-10-1`

}


export function use_from_timestamp(date: string) {
    let min = 0
    let seconds = 0
    let hours = 0
    const arr = date.split(':')
    arr.reverse()    
    arr.forEach((num, i) => {
              i++
        switch (i) {
            case 1:
                // 秒                
                seconds = Number(num) * 1000
                break;
            case 2:
                // 分                
                min = Number(num) * 60 * 1000
                break;
            case 3:
                // 时
                hours = Number(num) * 60 * 60 * 1000
                break;
        }
    })
    return min + hours + seconds
}
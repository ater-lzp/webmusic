/**
 * @Author: ater
 * @Date: 2024/5/31 19:09:26
 * @LastEditors: ater
 * @LastEditTime: 2024/5/31 19:09:26
 * Description: 高亮显示关键字
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
export const use_lighting = (title: string, keyword: string) => {
    const span = document.createElement('span')
    const new_tilte: string = (title as any).replaceAll(keyword, `<b class="blue_font">${keyword}</b>`)
    span.innerHTML = new_tilte
    return span
}

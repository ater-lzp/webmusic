/**
 * @Author: ater
 * @Date: 2024/7/2 17:44:30
 * @LastEditors: ater
 * @LastEditTime: 2024/7/2 17:44:30
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
import axios from "axios";

/**
 * 链接
 * @param url 资源链接
 */
export const use_download = (file_url: string | undefined) => {
    if (!file_url)
        return
    //   解析文件类型
    const regExp = /(\.[A-Za-z0-9]{1,10})$/
    const temp = regExp.exec(file_url)
    if (!temp)
        return
    const type = temp[1]
    return new Promise<string>(async (resolve, reject) => {
        try {
            const res = await axios({ url: file_url, method: "GET", responseType: "blob" })
            // 创建url
            const url = window.URL.createObjectURL(new Blob([res.data]));
            const link = document.createElement('a');
            link.href = url;
            // 设置下载
            link.setAttribute('download', `悦音阁_${Date.now()}${type}`); // 设置下载文件名
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            // 销毁
            window.URL.revokeObjectURL(url);
            resolve('下载完成')
        } catch (error: any) { reject(error.message) }
    })
}
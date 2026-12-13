/**
 * @Author: ater
 * @Date: 2024/6/13 19:34:15
 * @LastEditors: ater
 * @LastEditTime: 2024/6/13 19:34:15
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
import axios from "axios";
import { request, Response } from "./request";
import { host,port } from "../../public/config.json";
export const use_get_code_image = () => {
    return new Promise<any>((resolve, reject) => {
        axios({ url: 'https://www.mxnzp.com/api/verifycode/code?app_id=bintpqrcjstlhjox&app_secret=ksIAnI75rvG7jQcb5yGrRzChp5IGslr5&type=0&len=6' })
            .then(res => resolve(res.data.data))
            .catch(err => reject(err.message))
    })
}

export const use_to_home = (router: any) => {
    router.push('/home')
}

export const use_to_login = (router: any) => {
    router.push('/login')
}

export const use_do_signup = (user_name: string, password: string) => {
    return new Promise<Response>((resolve, reject) => {
        request({ url: `http://${host}:${port}/front/user/signup`, method: 'post', body: `user_name=${user_name}&password=${password}` })
            .then(res => resolve(res))
            .catch(err => reject(err))
    })
} 

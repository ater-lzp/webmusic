/**
 * @Author: ater
 * @Date: 2024/5/11 21:56:46
 * @LastEditors: ater
 * @LastEditTime: 2024/5/11 21:56:46
 * Description: 
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
import { createStore } from "vuex";

interface State {
    token: null | string,
    user_id: number,
    user_info: any | null,
    is_login: boolean
}

// 创建仓库实例
export default createStore<State>({
    state() {
        // 状态
        return {
            token: null, //初始没有token
            user_id: 0,
            user_info: null,
            is_login: false
        }
    },
    mutations: {
        // 更改状态的方法
        set_token(state: State, token: string) {
            state.token = token
        },
        set_user_id(state: State, user_id: number) {
            state.user_id = user_id
        },
        set_user_info(state: State, user_info: any) {
            state.user_info = user_info
        },
        set_is_login(state: State, is_login: boolean) {
            state.is_login = is_login
        }
    },
    modules: { //子仓库

    }
})
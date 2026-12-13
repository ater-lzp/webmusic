/**
 * @Author: ater
 * @Date: 2024/6/4 20:09:59
 * @LastEditors: ater
 * @LastEditTime: 2024/6/4 20:09:59
 * Description: 播放器配置项
 * Copyright: Copyright (©)}) 2024 ater. All rights reserved.
 */
import APlayer from 'aplayer';
import { ref, Ref, computed } from "vue";
import { use_music_lyric, use_music_url } from "./Intro/get_datalist";
import { request, Response } from "./request";
import { host, port } from "../../public/config.json";
import store from "../store/index";
import router from "../routes/index";
import { use_add_play_count } from "./music_detail";
export const use_music_id = ref(0)
import { use_to_music_detail } from "./music_detail";
export const aplayer: Ref<any> = ref(null) //初始化播放器实例
// 实例化播放器
const aplayer_list: Ref<audio[]> = ref([])

export let use_isPaused = ref(true)

export const use_addMyAudio = (id: string) => {
    aplayer.value = new APlayer({
        container: document.getElementById(id), //获取根节点
        audio: [], //音乐播放器列表
        fixed: true, //固定底部
        autoplay: false, //自动播放
        theme: '#409EFF', //主题色
        preload: 'none', //预加载
        lrcType: 3 //歌词类型=>网络链接
    })
    const arr = JSON.parse(window.localStorage.getItem('aplayer_list') as string)
    if (arr && arr.length) {
        aplayer.value.list.add(arr)
    }
    // 监听switch事件
    aplayer.value.on('listswitch', (e: { index: number }) => {
        const title = (document.getElementById('music_aplayer') as Element).querySelector('.aplayer-title') as Element
        use_music_id.value = aplayer.value.list.audios[e.index].id
        title?.setAttribute('music_id', String(use_music_id.value))
    })
    // 监听listadd事件
    aplayer.value.on('listadd', () => {
        window.localStorage.setItem('aplayer_list', JSON.stringify(toPlainObject(aplayer_list.value)))
    })
    //  数据加载完毕执行
    aplayer.value.on('loadeddata', () => {
        const current_id = use_music_id.value ? use_music_id.value : aplayer.value.list.audios.length ? aplayer.value.list.audios[0].id : 0
        use_music_id.value = current_id
        const user_id = window.localStorage.getItem('user_id')
        use_add_play_count(current_id)
            .then(res => console.log(res.message))
            .catch(err => console.log(err))
        // 将歌曲添加到播放历史    
        if (store.state.is_login)
            use_add_music_playhistory(Number(user_id), current_id)
                .then(res => console.log(res.message))
                .catch(err => console.log(err.message))
    })
    aplayer.value.on('play', () => { use_isPaused.value = false })
    aplayer.value.on('pause', () => { use_isPaused.value = true })
}
/**
 * 播放音频
 * @param index 需要播放的音频的索引
 */
export const use_play_music = (index?: number) => {
    return new Promise<void>((resolve, reject) => {
        aplayer.value.on('error', (err: any) => { reject(err) })
        if (index) aplayer.value.list.switch(index - 1)
        setTimeout(() => {
            if (aplayer.value.audio.paused) {
                aplayer.value.play()
                resolve()
            } else resolve()
        }, 0);
    })
}

function toPlainObject(array: any[]) {
    const plainArr: any[] = []
    array.forEach(reactiveObj => {
        const plainObj: any = {};
        for (const key in reactiveObj) {
            if (Object.prototype.hasOwnProperty.call(reactiveObj, key)) {
                plainObj[key] = reactiveObj[key];
            }
        }
        plainArr.push(plainObj)
    })
    return plainArr
}

/**
 * 添加歌曲到播放列表
 * @param audios 音频对象或者列表
 * @returns 歌曲索引
 */
export const use_add_to_list = (audios: audio[]): Promise<number> => {
    return new Promise<number>(async (resolve) => {
        // 遍历加载音频链接
        for (let index = 0; index < audios.length; index++) {
            const have = isHave(audios[index].id as number)
            if (have == -1) {
                try {
                    audios[index].url = await use_music_url(audios[index].id as number)
                } catch (error) { console.log(error); }
                try {
                    audios[index].lrc = await use_music_lyric(audios[index].id as number)
                } catch (error) { console.log(error); }
                // 加载完成后加入播放列表
                aplayer.value.list.add(audios[index])
                aplayer_list.value.push(audios[index])
                if (!index) resolve(aplayer.value.list.audios.length)
            } else {
                resolve(have + 1)
            }
        }
    })
}

export function use_stop() {
    aplayer.value.pause()
}

// 查找播放列表是否存在该歌曲id
function isHave(id: number) {
    let index = -1 //默认不存在
    aplayer.value.list.audios.find((audio: audio, i: number) => {
        if (audio.id == id) index = i
        return audio.id == id
    })
    return index
}

/**
 * 暂停播放
 */
export const use_paused = () => {
    aplayer.value.pause()
}

/**
 * 清空播放列表
 */
const use_clear = () => {
    return new Promise<void>((resolve, reject) => {
        aplayer.value.on('listclear', () => { resolve() })
        aplayer.value.on('error', (err: any) => { reject(err) })
        aplayer.value.list.clear()
        aplayer_list.value = []
    })
}

/**
 * 格式化歌手列表
 * @param singers 歌手列表
 */
export const use_format_singer = (singers: use_singer[]): string => {
    let temp: string = '';
    return computed(() => { for (const singer of singers) { if (singer.singer_name) temp += ' ' + singer.singer_name; else return '未知' } return temp }).value
}


/**
 * 播放当前歌曲
 * @param music 当前歌曲对象
 */
export const use_add_music = async ({ music_id, music_name, singers, img_url }: use_music) => {
    const singers_str = use_format_singer(singers as use_singer[])
    const index = await use_add_to_list([{ name: music_name, artist: singers_str, cover: img_url, url: '', lrc: '', id: music_id }])
    console.log(index);
    try {
        await use_play_music(index)
    } catch (error) { console.log(error); }
    try {
    } catch (error) { console.log(error); }
}

/**
 * 播放当前歌曲列表
 * @param music_list 当前歌曲列表
 */
export const use_add_music_list = async (music_list: use_music[]) => {
    const audios: audio[] = []
    music_list.forEach(({ music_id, music_name, singers, img_url }: use_music) => {
        const singers_str = use_format_singer(singers as use_singer[])
        audios.push({ name: music_name, artist: singers_str, cover: img_url, url: '', lrc: '', id: music_id })
    })
    try {
        await use_clear()
    } catch (error) { console.log(error); }
    await use_add_to_list(audios)
    try {
        await use_play_music(0)
    } catch (error) { console.log(error); }
}

export const use_create_aplayer = (domId: string) => {
    use_addMyAudio(domId);
    const title = document.getElementById('music_aplayer')?.querySelector('.aplayer-title')
    title?.addEventListener('click', (e: Event) => {
        const music_id = (e?.target as any)?.getAttribute('music_id')
        use_to_music_detail(music_id, router)
    })
}

/**
 * 添加音乐至播放历史
 * @param user_id 
 * @param music_id 
 */
export const use_add_music_playhistory = (user_id: number, music_id: number) => {
    return new Promise<Response>((resolve, reject) => {
        request({ url: `http://${host}:${port}/front/user/music_history?user_id=${user_id}&music_id=${music_id}`, method: 'post' })
            .then(res => resolve(res))
            .catch(err => reject(err.message))
    })
}

/**
 * 销毁播放器实例
 */
export const use_destroy = () => {

    aplayer.value?.destroy()
}

/**
 * 音频接口
 */
export interface audio {
    name: string,
    artist: string,
    url?: string,
    cover: string,
    lrc?: string,
    theme?: string,
    id?: number
}


/**
 * 音乐接口
 */
interface use_music {
    "music_id": number,
    "music_name": string,
    "length": number,
    "album_id": number,
    "album_name": string,
    "img_url": string,
    "play_count": number,
    "click_count": number,
    "public_time": number,
    "size": number,
    "singers"?: use_singer[],
    "singer_id"?: number,
    "singer_name"?: string
}


/**
 * 歌手接口
 */
interface use_singer {
    "singer_id": number,
    "singer_name": string,
    "avatar_url"?: string
}
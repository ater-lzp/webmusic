<!--
 * @Author: zyl
 * @Date: 2024-05-12 14:59:22
 * @LastEditors: zyllin 1210928465@qq.com
 * @LastEditTime: 2024-06-26 15:57:09
 * @FilePath: \final-project_2024\2024上半学期期末项目\项目源码\music_project\src\views\Home\Intro.vue
-->
<template>
  <el-main v-loading.lock="loading" element-loading-text="加载中...">
    <el-row>
      <el-col :span="24" style="background-color: #f0f0f0;">
        <!-- 专辑推荐 -->
        <Swiper swiper_title="专辑推荐" :datalist="datalist.swipers.list" swiper_height="15vw" :swiper_row="1"
          :swiper_col="5" :span="4">
          <template v-slot="{ item_obj }">
            <div class="bg" style="height: 100%;display: flex; flex-direction: column; justify-content: space-between;">
              <el-image :src="item_obj.cover_url" fit="contain"
                @click="use_to_album_detail(item_obj.album_id, router)" />
              <div style="overflow: hidden;  white-space: nowrap;" class="text_font margin-5"
                @click="use_to_album_detail(item_obj.album_id, router)">{{
                  use_name_limit(item_obj.album_name, 15) }}</div>
              <div class="margin-5">
                <span class="gray_font hover-underline margin-right-8"
                  @click="use_to_artist_detail(item_obj.singer_id, router)">{{
                    item_obj.singer_name
                  }}</span>
              </div>
            </div>
          </template>
        </Swiper>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="24" style="background-color:#eaeaea">
        <!-- 热门歌单 -->
        <Swiper swiper_title="热门歌单" :datalist="datalist.hot_playlist.list" swiper_height="32vw" :swiper_row="2"
          :swiper_col="5" :span="4">
          <template v-slot="{ item_obj }">
            <div class="bg" style="height: 95%;display: flex; flex-direction: column; justify-content: space-between;"
              @click="use_to_song_sheet_detail(item_obj.playlist_id, router)">
              <el-image :src="item_obj.cover_url" fit="contain" />
              <div style="overflow: hidden;  white-space: nowrap;" class="text_font margin-5">{{
                use_name_limit(item_obj.playlist_name, 12) }}</div>
              <div class="margin-5">
                <span style="font-size: 12px;display: flex;align-items: center;" class="gray_font"><el-icon size="16">
                    <StarFilled />
                  </el-icon>{{ item_obj.collect_count }}</span>
              </div>
            </div>
          </template>
        </Swiper>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="24" style="background-color: #f0f0f0;">
        <!-- 新歌推荐 -->
        <Swiper swiper_title="新歌推荐" :datalist="datalist.new_music.list" swiper_height="24vw" :swiper_row="3"
          :swiper_col="3" :span="7">
          <template v-slot="{ item_obj }">
            <div style="height: 85%;width: 100%; display: flex;align-items: center;" class="bg">
              <div class="play_music" style="width: 6.5vw;height: 6.5vw;" @click="use_add_music(item_obj)">
                <div class="mark" style="height: 100%;width: 100%;"> <el-icon>
                    <VideoPlay />
                  </el-icon> </div>
                <el-avatar :src="item_obj.img_url" shape="square" style="height: 100%;width: 100%;z-index: 1;">
                  <img src="/images/cd.jpg" />
                </el-avatar>
              </div>
              <div
                style="width: 68%; height: 6.5vw; display: flex; justify-content: space-between; align-items: center;">
                <div>
                  <div class="text_font margin-5" @click="use_to_music_detail(item_obj.music_id, router)">{{
                    use_name_limit(item_obj.music_name, 12) }}</div>
                  <div class="margin-5">
                    <span v-for="singer in item_obj.singers" :key="singer"
                      class="gray_font hover-underline margin-right-8"
                      @click="use_to_artist_detail(singer.singer_id, router)"> {{
                        `${use_name_limit(singer.singer_name, 12)}\t`
                      }} </span>
                  </div>
                </div>
                <span class="gray_font margin-5">{{ format_time(item_obj.length) }}</span>
              </div>
            </div>
          </template>
        </Swiper>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="24" style="background-color: #eaeaea;">
        <!-- 排行榜 -->
        <h2 class="title">排行榜</h2>
        <div id="all_list">
          <ul class="bg" style="margin-bottom: 25px; padding-bottom: 15px;">
            <li>
              <h4>热门榜 <el-icon class=" text_font" @click="use_add_music_list(datalist.hot_list.list)">
                  <VideoPlay />
                </el-icon> </h4>
            </li>
            <li v-for="(music, index) in datalist.hot_list.list" :key="music.music_id" class="list">
              <span class="top">{{ index + 1 }}</span>
              <el-icon class="ico  text_font" @click="use_add_music(music)">
                <VideoPlay />
              </el-icon>
              <span class="title  text_font" @click="use_to_music_detail(music.music_id, router)"> {{
                use_name_limit(music.music_name,
                  20) }}</span>
            </li>
          </ul>
          <ul class="bg" style="padding-bottom: 15px;">
            <li>
              <h4>新歌榜 <el-icon class="text_font" @click="use_add_music_list(datalist.new_list.list)">
                  <VideoPlay />
                </el-icon> </h4>
            </li>
            <li v-for="(music, index) in datalist.new_list.list" :key="music.music_id" class="list">
              <span class="top">{{ index + 1 }}</span>
              <el-icon class="ico  text_font" @click="use_add_music(music)">
                <VideoPlay />
              </el-icon>
              <span class="title  text_font" @click="use_to_music_detail(music.music_id, router)"> {{
                use_name_limit(music.music_name,
                  20) }}</span>
            </li>
          </ul>
          <ul class="bg" style="padding-bottom: 15px;">
            <li>
              <h4>飙升榜 <el-icon class="text_font" @click="use_add_music_list(datalist.improve_list.list)">
                  <VideoPlay />
                </el-icon> </h4>
            </li>
            <li v-for="(music, index) in datalist.improve_list.list" :key="music.music_id" class="list">
              <span class="top">{{ index + 1 }}</span>
              <el-icon class="ico  text_font" @click="use_add_music(music)">
                <VideoPlay />
              </el-icon>
              <span class="title  text_font" @click="use_to_music_detail(music.music_id, router)"> {{
                use_name_limit(music.music_name,
                  20) }}</span>
            </li>
          </ul>
        </div>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="24" style="background-color:#f0f0f0">
        <!-- mv推荐 -->
        <Swiper swiper_title="MV推荐" :datalist="datalist.hot_mv.list" swiper_height="34vw" :swiper_row="2"
          :swiper_col="3" :span="7">
          <template v-slot="{ item_obj }">
            <div class="bg" style="height: 92%; display: flex; flex-direction: column; justify-content: space-between;">
              <el-image :src="item_obj.cover_url" fit="contain" @click="use_to_mv_detail(item_obj.mv_id, router)" />
              <div style="flex: 1; display: flex;flex-direction: column;justify-content: space-around;">
                <div style="overflow: hidden; white-space: nowrap;" class="text_font margin-left-4"
                  @click="use_to_mv_detail(item_obj.mv_id, router)">{{ use_name_limit(item_obj.mv_name, 20) }}</div>
                <div>
                  <span v-for="singer in item_obj.singers" :key="singer.singer_id"
                    class="gray_font hover-underline margin-left-4"
                    @click="use_to_artist_detail(singer.singer_id, router)">{{ `${singer.singer_name}` }}</span>
                </div>
                <div style="display: flex;align-items: center;" class="gray_font margin-left-4">
                  <el-icon size="16">
                    <VideoPlay />
                  </el-icon>{{ `\t${item_obj.play_count}` }}次
                </div>
              </div>
            </div>
          </template>
        </Swiper>
      </el-col>
    </el-row>
  </el-main>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useRouter } from 'vue-router'
import { get_datalist, datalist } from "../../ts/Intro/get_datalist";
import { format_time } from "../../ts/time";
import Swiper from "../../components/home/Intro/Swiper.vue";
import { use_name_limit } from "../../ts/name_limit";
import { use_to_music_detail } from "../../ts/music_detail";
import { use_to_artist_detail } from "../../ts/Artist/artist_detail";
import { use_to_album_detail } from "../../ts/album_detail";
// 播放器hooks
import { use_add_music_list, use_add_music } from "../../ts/aplayer";
// import { use_add_to_list, use_play_music, use_music, use_format_singer, use_singer, use_clear, use_wait } from "../../ts/aplayer";

import { use_to_song_sheet_detail } from "../../ts/Song_sheet/playlist_detail";
import { use_to_mv_detail } from "../../ts/Mv/mv_detail";

const loading = ref(true)

// 音乐播放器组件
onMounted(() => {
  // 获取首页数据列表
  get_datalist(() => {
    loading.value = false
  })
})
const router = useRouter()

</script>
<style scoped>
#all_list {
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
}

#all_list h4 {
  display: flex;
  align-items: center;
  justify-content: center;
}

#all_list h4>.el-icon {
  margin: 0 2px;
  font-size: large;
}

.title {
  text-align: center
}

ul {
  list-style-type: none;
  margin: 0;
  padding: 0;
  width: 30%;
  height: 100%;
}

ul h4 {
  text-align: center
}

.list {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 5px;
}

.list>.title {
  width: 70%;
  overflow: hidden;
  white-space: nowrap;
  text-align: start
}

.list>.ico {
  width: 15%;
  text-align: center
}

.list>.top {
  width: 15%;
  text-align: center
}

.play_music {
  position: relative;
}

.play_music>.mark {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 2;
  display: flex;
  justify-content: center;
  align-items: center;
  color: white;
  opacity: 0;
  transition: all 0.5s;
  font-size: 0px;
}

.play_music>.mark:hover {
  background-color: rgba(0, 0, 0, 0.5);
  opacity: 1;
  font-size: 3dvw;
}
</style>
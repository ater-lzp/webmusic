<template>
  <el-header class="bgColor">
    <el-row>
      <el-col class="hidden-sm-and-down" :lg="2"></el-col>
      <el-col :xs="6" :sm="5" :md="4" :lg="3" id="LOGO" class="center">
        <img src="/images/LOGO2.png" id="webUrl" />
      </el-col>
      <el-col :xs="8" :sm="6" :md="9" :lg="8" class="center">
        <el-menu :default-active="activeIndex" class="el-menu-demo bgColor" mode="horizontal" background-color="#62788966"
          text-color="#fff" active-text-color="#fff" @select="handleSelect" router>
          <!-- text-color="#424242" -->
          <el-menu-item index="/home">音乐台</el-menu-item>
          <el-menu-item index="/follow">关注</el-menu-item>
          <el-menu-item index="/mymusic">我的音乐</el-menu-item>
        </el-menu>
      </el-col>
      <el-col :sm="8" :md="7" :lg="6" class="center hidden-xs-only">

        <div id="serverBox" class="bg" style="background-color: white; border: 1px solid #e0e0e0;">

          <el-popover placement="bottom-start" :visible="visible" :width="300">
            <template #reference>
              <input type="type" placeholder="歌曲/歌手/歌单/MV/专辑/用户" @input="KeyWordAssociation" @blur="visible = false"
                v-model.trim="keyword" @keyup.enter="search" />
            </template>
            <!-- 联想词 -->
            <div v-if="musics.length">
              <h4>歌曲</h4>
              <ol>
                <li class="active_color" v-for=" ({ music_id, music_name }) in musics" :key="music_id"
                  @click="use_to_music_detail(music_id, router)">
                  {{ music_name }}
                </li>
              </ol>
            </div>
            <div v-if="singers.length">
              <h4>歌手</h4>
              <ol>
                <li class="active_color" v-for=" ({ singer_id, singer_name }) in singers" :key="singer_id"
                  @click="use_to_artist_detail(singer_id, router)">{{
                    singer_name }}</li>
              </ol>
            </div>
            <div v-if="playlists.length">
              <h4>歌单</h4>
              <ol>
                <li class="active_color" v-for=" ({ playlist_id, playlist_name }) in playlists" :key="playlist_id"
                  @click="use_to_song_sheet_detail(playlist_id, router)">{{
                    playlist_name }}</li>
              </ol>
            </div>
            <div v-if="mvs.length">
              <h4>MV</h4>
              <ol>
                <li class="active_color" v-for=" ({ mv_id, mv_name }) in mvs" :key="mv_id"
                  @click="use_to_mv_detail(mv_id, router)">
                  {{
                    mv_name }}</li>
              </ol>
            </div>
            <div v-if="albums.length">
              <h4>专辑</h4>
              <ol>
                <li class="active_color" v-for=" ({ album_id, album_name }) in albums" :key="album_id"
                  @click="use_to_album_detail(album_id, router)">{{
                    album_name }}</li>
              </ol>
            </div>
            <div v-if="users.length">
              <h4>用户</h4>
              <ol>
                <li class="active_color" v-for=" ({ user_id, user_name }) in users" :key="user_id">{{
                  user_name }}</li>
              </ol>
            </div>
          </el-popover>

          <!-- <el-button type="primary" @click="search">搜索</el-button> -->
          <el-icon @click="search" size="24" @mouseover="hover = true" @mouseout="hover = false"
            :color="hover ? '#2196F3' : 'gray'">
            <Search />
          </el-icon>
        </div>

      </el-col>
      <el-col :xs="10" :sm="5" :md="4" :lg="3" class="center">
        <template v-if="store.state.is_login">

          <el-dropdown>
            <span class="el-dropdown-link">
              <el-avatar :size="60" :src="store.state.user_info.avatar_url" alt="悦音阁-用户头像">
                {{ store.state.user_info.user_name }}
              </el-avatar>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <!-- <el-dropdown-item>个人主页</el-dropdown-item> -->
                <el-dropdown-item @click="use_to_setting(user_id, router)">个人设置</el-dropdown-item>
                <el-dropdown-item @click="use_quit_login(store)">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </template>
        <template v-else>
          <router-link to="/login">
            <el-button  id="loginBtn">登录</el-button>
          </router-link>
          <router-link to="/signup">
            <el-button  id="signupBtn">注册</el-button></router-link>
        </template>

      </el-col>
      <el-col class="hidden-sm-and-down" :lg="2"></el-col>
    </el-row>
  </el-header>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from "vue-router";
import { ref, Ref, defineProps, watch } from "vue";
import { useStore } from 'vuex'
import { use_quit_login } from "../ts/login";
import { use_to_setting } from "../ts/setting";
import { use_get_music_list, use_get_singer_list, use_get_mv_list, use_get_album_list, use_get_playlist_list, use_get_user_list } from "../ts/Search/get_datalist";
import type { music, singer, playlist, user, mv, album } from "../ts/request";
import { use_to_music_detail } from "../ts/music_detail";
import { use_to_artist_detail } from "../ts/Artist/artist_detail";
import { use_to_song_sheet_detail } from "../ts/Song_sheet/playlist_detail";
import { use_to_album_detail } from "../ts/album_detail";
import { use_to_mv_detail } from "../ts/Mv/mv_detail";

const store = useStore()
const route = useRoute();
const router = useRouter();
const activeIndex = ref("/home");
const user_id = Number(localStorage.getItem('user_id'))    //用户id
const props = defineProps({ keyword: { type: String } });
const visible = ref(false) //是否显示建议
const hover = ref(false)
const musics: Ref<music[]> = ref([])
const singers: Ref<singer[]> = ref([])
const playlists: Ref<playlist[]> = ref([])
const mvs: Ref<mv[]> = ref([])
const albums: Ref<album[]> = ref([])
const users: Ref<user[]> = ref([])

activeIndex.value = route.fullPath;

const handleSelect = (_key: string, _keyPath: string) => { };
// 定义搜索内容
const keyword: Ref<string> = ref("");
keyword.value = props.keyword as string;
const search = () => {
  if (!keyword.value || keyword.value === "") return; //未输入关键字禁止搜索
  router.push({ path: "/search", query: { keyword: keyword.value } });
};
watch(props, (newProps) => {
  keyword.value = newProps.keyword as string;
});

// 关键词联想
const KeyWordAssociation = async () => {
  if (keyword.value == '') {
    visible.value = false
    return
  } else visible.value = true
  try {
    musics.value = await use_get_music_list(keyword.value, 1, 4)
  } catch (error) { console.log(error); }
  try {
    singers.value = await use_get_singer_list(keyword.value, 1, 2)
  } catch (error) { console.log(error); }
  try {
    playlists.value = await use_get_playlist_list(keyword.value, 1, 2)
  } catch (error) { console.log(error); }
  try {
    albums.value = await use_get_album_list(keyword.value, 1, 2)
  } catch (error) { console.log(error); }
  try {
    mvs.value = await use_get_mv_list(keyword.value, 1, 2)
  } catch (error) { console.log(error); }
  try {
    users.value = await use_get_user_list(keyword.value, 1, 2)
  } catch (error) { console.log(error); }

}


</script>

<style scoped>
.bgColor {
  background-color: #00a9ff !important;
}

.el-header {
  height: 80px;
}

.el-row {
  height: 100%;
}

#LOGO {
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

#webUrl {
  height: 100%;
}

.el-menu {
  width: 100%;
  height: 80px;
}

ol {
  padding: 0;
  margin: 15px;
}

h4 {
  margin: 0;
  padding: 0;
}

.el-menu li {
  font-size: 18px;
}

@media screen and (min-width: 1490px) {
  #serverBox {
    width: 300px;
  }
}

@media screen and (min-width: 1085px) and (max-width: 1490px) {
  #serverBox {
    width: 250px;
  }
}

@media screen and (max-width: 1085px) {
  #serverBox {
    width: 180%;
  }
}

#signupBtn,
#loginBtn {
  margin: 0 2px;
  border-radius: 2px;
}

#serverBox {
  height: 40px;
  margin: 20px 0;
  border-radius: 2px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 5px;
}

#serverBox input {
  font-size: 14px;
  width: 75%;
  border: 0;
  outline: 0;
  background-color: #ffffff00;
}

#serverBox button {
  width: 20%;
  border-radius: 3px;
}

.center {
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
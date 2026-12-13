/*
 * @Author: zyl
 * @Date: 2024-05-11 20:24:44
 * @LastEditors: zyllin 1210928465@qq.com
 * @LastEditTime: 2024-06-01 12:06:56
 * @FilePath: \final-project_2024\2024上半学期期末项目\项目源码\music_project\src\main.ts
 */
import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import 'element-plus/theme-chalk/display.css'
import router from "./routes/index.ts";
import store from "./store/index.ts";
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

const app = createApp(App)
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
app.use(ElementPlus).use(router).use(store).mount('#app')

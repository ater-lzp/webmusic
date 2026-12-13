# 悦音阁 · Web 音乐平台

一个前后端分离的 Web 音乐网站。前台提供音乐浏览、搜索、播放、收藏、评论、歌单与 MV 观看；后台提供用户管理、音乐内容管理、评论管理与数据看板。

---

## 一、项目组成

仓库由三个可独立运行的服务组成，三者通过 HTTP 通信：

| 模块 | 目录 | 作用 | 技术栈 | 默认端口 |
| --- | --- | --- | --- | --- |
| 前端 | `music_project/` | 页面与交互，浏览器访问入口 | Vue 3 + TypeScript + Vite + Element Plus + Vuex + Vue Router + APlayer + ECharts | 5174（开发） |
| 业务后端 | `server/` | 提供 REST 接口，读写 MySQL | Node.js + Express + MySQL + JWT + Multer | 3001 |
| 文件服务 | `file_server/` | 图片 / 音频 / 歌词 / MV 的存储、静态访问与上传 | Node.js + Express + Multer | 666 |

### 数据流

```
浏览器
  ├─ 页面资源 ────────► 前端 Vite (5174)
  ├─ 接口请求 ────────► 业务后端 (3001) ──► MySQL (musicdb)
  └─ 图片/音频/歌词 ──► 文件服务 (666) /media/**  ← 后台上传写入该目录
```

- 前端通过 `public/config.json` 中的地址直连业务后端与文件服务（接口均为绝对地址，未使用 Vite 代理）。
- 后端返回的封面、头像等字段是文件名，由后端拼成 `http://{文件服务地址}/media/{分类}/{文件名}` 后返回。
- 后台新增/上传歌曲时，文件写入 `file_server/public/media/` 下对应分类目录，元数据写入 MySQL。

---

## 二、功能概览

**前台**

- 首页推荐：专辑轮播、热门歌单、各类排行榜（热门 / 新歌 / 飙升）
- 排行榜、歌单、歌手、MV 四个频道，均支持分类筛选与分页
- 全局搜索：歌曲 / 歌手 / 专辑 / MV / 歌单 / 用户
- 歌曲与 MV 详情页：播放器（APlayer）、歌词、评论与点赞
- 我的音乐：收藏的歌曲 / 歌单 / MV、播放历史、自建歌单
- 关注歌手、个人资料与密码修改、登录 / 注册

**后台**（入口 `/admin`）

- 管理员登录（角色 `admin`）
- 用户列表、禁用 / 解禁用户
- 音乐列表、新增音乐（含音频 / 封面上传）、修改、删除
- 评论列表与删除
- 用户数据看板（性别、年龄段、账号状态分布，ECharts 图表）

---

## 三、部署

### 3.1 环境要求

- Node.js 18 及以上（推荐 20 / 22）
- MySQL 8.0（接口使用了 `JSON_ARRAYAGG`，需 5.7.22 及以上，推荐 8.0）
- npm 9 及以上

### 3.2 初始化数据库

仓库提供建表与演示数据脚本 `server/sql/musicdb.sql`（共 18 张表），直接导入即可：

```bash
cd server
mysql -uroot -p --default-character-set=utf8mb4 < sql/musicdb.sql
```

脚本会**重建** `musicdb` 库，请勿在有真实数据的库上重复执行。

> 必须带 `--default-character-set=utf8mb4`。Windows 下 MySQL 客户端默认字符集为 GBK，漏掉该参数会导致中文数据导入报 `Incorrect string value`。

演示账号：

| 账号 | 密码 | 角色 | 用途 |
| --- | --- | --- | --- |
| `admin` | `123456` | admin | 后台 `/admin` |
| `test` | `123456` | user | 前台登录 |

主要数据表：`users`、`singers`、`albums`、`musics`、`mv`、`playlists` 及其关联表（`music_singer`、`mv_singer`、`playlist_music`、`user_singer`）、`collections`（收藏）、`comments`、`comment_like`、`playhistory`（播放历史）、各分类表 `singer_categories` / `mv_categories` / `playlist_categories`。

### 3.3 配置业务后端

`server/config.js` 不纳入版本管理，需手动创建。该文件需同时导出三组配置：

```js
module.exports = {
    dbConfig: {                        // module/dbutil.js 使用
        host: "127.0.0.1",
        port: 3306,
        user: "root",
        password: "root",
        database: "musicdb",
        multipleStatements: true       // 删除歌单等接口依赖多语句执行
    },
    serverConfig: {                    // app.js 监听地址、绝对链接拼接
        host: "127.0.0.1",
        port: 3001,
        public_host: "127.0.0.1"       // 对前端可访问的地址，用于拼头像等链接
    },
    staticServer: {                    // public/js/join.js：图片/音频/歌词的对外地址
        host: "127.0.0.1",
        port: 666,
        root: "/media"                 // 指向 file_server 的 public/media
    }
}
```

三点容易出错：

1. `multipleStatements` 必须为 `true`，否则删除歌单、删除音乐等接口会报错。
2. `public_host` 不能省略，`control/front/user.js`、`comment.js`、`back/*` 直接解构该字段。
3. `staticServer` 指向**文件服务**（666），`root` 为 `/media`；若指向业务后端自身，图片会 404。

### 3.4 安装依赖

```bash
cd music_project && npm install
cd ../server && npm install
cd ../file_server && npm install
```

### 3.5 启动（按顺序）

```bash
# 1. 文件服务（静态资源，建议先起）
cd file_server && npm start          # http://127.0.0.1:666

# 2. 业务后端
cd server && node app.js             # http://127.0.0.1:3001

# 3. 前端
cd music_project && npm run dev      # http://localhost:5174
```

访问 `http://localhost:5174` 即为前台首页；后台入口 `http://localhost:5174/admin`。

三个服务之间无启动依赖校验，但顺序颠倒时前端首屏会因接口未就绪而空白，刷新即可。

### 3.6 前端配置

`music_project/public/config.json` 决定前端连哪个后端：

```json
{
    "host": "127.0.0.1",
    "port": 3001,
    "file_host": "127.0.0.1",
    "file_port": 666
}
```

该文件通过 `import ... from "../../public/config.json"` 被**编译期**内联进打包产物，运行时修改不生效：**改完必须重新构建**。

### 3.7 生产构建

```bash
cd music_project
npm run build        # 产物在 music_project/dist
```

构建先执行 `vue-tsc` 类型检查，产出 `dist/`。将 `dist/` 交由 Nginx 托管即可，参考配置：

```nginx
server {
    listen 80;
    server_name example.com;

    root /var/www/webmusic/dist;
    index index.html;

    # 前端为 history 路由，未匹配路径回退到 index.html
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

生产环境需同步调整两处地址：

1. 把 `music_project/public/config.json` 的 `host` / `file_host` 改为对外域名或 IP，再执行 `npm run build`；
2. 把 `server/config.js` 的 `public_host`、`staticServer.host` 改为对外地址，并让业务后端（3001）与文件服务（666）在服务器上常驻（如 PM2 或 systemd）。

### 3.8 端口一览

| 服务 | 端口 | 可否修改 |
| --- | --- | --- |
| 前端（开发） | 5174 | `music_project/vite.config.ts` 的 `server.port` |
| 业务后端 | 3001 | `server/config.js` 的 `serverConfig.port`，并同步 `public/config.json` 的 `port` |
| 文件服务 | 666 | 环境变量 `PORT`（`file_server/bin/www` 读取），并同步 `public/config.json` 的 `file_port` 与 `config.js` 的 `staticServer.port` |

> 当前仓库内的配置使用 3001 / 666 / 5174。若改回常见的 3000 / 5173，注意同时更新上表列出的对应文件，并确认端口未被其他程序占用。

---

## 四、媒体文件说明

仓库只包含代码与少量示例图片，**不包含音频、歌词与 MV 视频**。文件服务读取的目录为：

```
file_server/public/media/
├── images/    # 封面、歌手头像、歌单封面
├── musics/    # .mp3 音频
├── lyrics/    # .lrc 歌词
└── mv/        # .mp4 视频
```

数据库中的 `musics.url`、`musics.lyrics_url`、`mv.url`、封面字段都只存文件名，实际文件需按上表放入对应目录，否则播放与画面会 404（页面本身仍能正常渲染）。

---

## 五、常见问题

| 现象 | 原因与处理 |
| --- | --- |
| 启动后端报 `Cannot find module './config'` | `server/config.js` 未创建，按 3.3 补齐 |
| 后端 500，日志提示 `ER_BAD_DB_ERROR` | 未导入 `server/sql/musicdb.sql`，或 `dbConfig.database` 与库名不一致 |
| 图片 / 音频请求 404 | 文件服务未启动、`staticServer` 配置错误，或文件确实不在 `media/` 对应目录 |
| 中文数据导入报 `Incorrect string value` | 导入时补上 `--default-character-set=utf8mb4` |
| 登录提示「未登录」并被跳回首页 | JWT 已过期（有效期 168h）或后端重启导致内存中的 token 列表被清空，重新登录即可 |
| 改了 `public/config.json` 但地址没变 | 该配置在构建期内联，需重新 `npm run build`（开发模式下刷新即可） |

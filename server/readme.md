# 业务后端

技术栈：Node.js + Express + MySQL + JWT。

## 配置

`config.js` 不纳入 git 索引（见 `.gitignore`），需手动创建。完整字段与部署步骤见项目根目录的 [`README.md`](../README.md)。

最小示例：

```js
module.exports = {
    dbConfig: {
        host: "127.0.0.1",
        port: 3306,
        user: "root",
        password: "root",
        database: "musicdb",
        multipleStatements: true
    },
    serverConfig: {
        host: "127.0.0.1",
        port: 3001,
        public_host: "127.0.0.1"
    },
    staticServer: {
        host: "127.0.0.1",
        port: 666,
        root: "/media"
    }
}
```

## 启动

```bash
npm install
mysql -uroot -p --default-character-set=utf8mb4 < sql/musicdb.sql   # 首次
node app.js
```

接口分两组：`/front/*`（前台）与 `/back/*`（后台）。

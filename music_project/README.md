# 前端

技术栈：Vue 3 + TypeScript + Vite + Element Plus + Vuex + Vue Router + APlayer + ECharts。

## 后端地址配置

后端地址写在 `public/config.json`（**不是** `src/ts/config.ts`，该文件中的常量已被注释，未使用）：

```json
{
    "host": "127.0.0.1",
    "port": 3001,
    "file_host": "127.0.0.1",
    "file_port": 666
}
```

该文件通过 `import` 被编译期内联，**修改后需重新构建**才在打包产物中生效。

## 启动

```bash
npm install
npm run dev      # http://localhost:5174
npm run build    # 产物在 dist/
```

完整部署说明见项目根目录的 [`README.md`](../README.md)。

# 给你的一封星际情书

一个无需构建工具的静态单页小项目：点击唤醒星空、阅读表白文字，并展示相识/相恋时长和你们的故事。适合部署到 GitHub Pages，也可以直接作为静态网页托管。

## 个性化配置

打开 `config.js`，修改里面的 `window.LOVE_CONFIG`。常用字段：

- `togetherSince`：计时起点，使用 ISO 日期时间并写明时区，例如 `2024-05-20T13:14:00+08:00`。计时会从该时间开始累计，不再依赖访客点击 YES 的时间。
- `stories`：故事列表，每项包含 `date` 和 `text`，可按需添加或删除。
- `lines`：开场表白文字。
- `quotes`：纪念页随机显示的寄语。
- `photoUrl`：纪念页背景图片地址；设为空字符串即可关闭图片。
- `title`、`wakePrompt`、`counterLabel`：页面标题和展示文案。

页面 HTML 与配置分离，更新故事和日期时只需编辑 `config.js`。页面记忆“已接受”状态保存在当前浏览器的 localStorage；想重新体验开场时，在浏览器开发者工具 Console 执行：

```js
localStorage.removeItem('love_page_accepted_v1');
location.reload();
```

## 本地预览

直接打开 `index.html` 即可预览。也可以在项目目录运行一个静态文件服务器：

```bash
python3 -m http.server 8000
```

然后访问 <http://localhost:8000>。

## 发布到 GitHub Pages

在仓库 Settings → Pages 中选择要发布的分支和目录（通常为根目录），保存后使用 GitHub 提供的站点地址访问。

## 开源与隐私提示

这是纯前端页面，不会向项目作者的服务器发送访客输入或关系信息。公开仓库中的 `config.js` 会对所有人可见；发布前请确认愿意公开其中的日期、故事和图片链接。建议仅使用自己创作或已获授权的照片，并避免填写住址、电话等敏感信息。

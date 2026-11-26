# A Page of Stars

A small, static love-letter page with six languages: Simplified Chinese, English, Japanese, Korean, French, and German. The page follows the browser language on first visit; visitors can switch languages at any time. Their choice is remembered in their browser.

## Customize

Edit `config.js`:

- `togetherSince`: relationship start date in ISO format with timezone, e.g. `2024-05-20T13:14:00+08:00`.
- `photoUrl`: optional background image URL; set it to `''` to disable.
- `translations`: edit each language’s text, stories, and timer units. Add or remove story entries as needed.
- `title`: optional title shared across all languages. Leave empty to use translated titles.

## Preview and publish

Open `index.html` directly, or run `python3 -m http.server 8000` and visit <http://localhost:8000>. To publish with GitHub Pages, choose the repository branch and root folder in **Settings → Pages**.

## Privacy

This is a static, client-side page. Language and the accepted state are stored in the visitor’s browser only. The public `config.js` is visible to everyone, so avoid publishing private or sensitive relationship details. Use images you own or have permission to use.

---

# 给你的一页星河

一个无需构建工具的静态情书页面，支持简体中文、英语、日语、韩语、法语和德语。首次访问时会根据浏览器语言选择页面语言，也可以随时手动切换；选择会保存在当前浏览器。

## 个性化

编辑 `config.js`：

- `togetherSince`：相恋/相识起始时间，使用带时区的 ISO 格式，例如 `2024-05-20T13:14:00+08:00`。
- `photoUrl`：可选背景图片地址；设为 `''` 可关闭。
- `translations`：分别编辑各语言的文案、故事和计时单位；故事条目可以增删。
- `title`：可选的全语言共用标题；留空时使用各语言标题。

## 预览与发布

直接打开 `index.html`，或运行 `python3 -m http.server 8000` 并访问 <http://localhost:8000>。发布到 GitHub Pages 时，在 **Settings → Pages** 选择要发布的分支和根目录。

## 隐私

项目是纯静态前端，语言偏好和接受状态只保存在访客自己的浏览器中。公开的 `config.js` 对所有人可见，请勿填写隐私或敏感信息；请使用自己拥有或获授权的图片。

# A Page of Stars

**[Open the live page](https://liubdev.github.io/a-page-of-stars/)** · [简体中文](#给你的一页星河)

A small, static love-letter page beneath an animated night sky. It supports Simplified Chinese, English, Japanese, Korean, French, and German, with automatic browser-language selection and a manual language switcher.

## Features

- A starry intro, a short love-letter sequence, and a live relationship timer.
- Six languages: `zh-CN`, `en`, `ja`, `ko`, `fr`, and `de`.
- Personalize the start date, background image, messages, quotes, and memories in `config.js`.
- Static front end—no build step or server-side account required.

## Customize

Edit `config.js`:

- `togetherSince`: relationship start date in ISO format with timezone, e.g. `2024-05-20T13:14:00+08:00`.
- `photoUrl`: optional background image URL; set it to `''` to disable.
- `translations`: edit each language’s messages, stories, and timer units.
- `title`: optional title shared across languages; leave empty for translated titles.

## Preview locally

Open `index.html`, or run a local static server:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Privacy

Language preference and the accepted state are stored in the visitor’s browser. Public repository configuration is visible to everyone, so avoid publishing private relationship details and use images you have permission to share.

---

# 给你的一页星河

**[在线体验](https://liubdev.github.io/a-page-of-stars/)**

一个星空主题的静态情书页面，支持简体中文、英语、日语、韩语、法语和德语。首次访问时会根据浏览器语言选择，也可以手动切换。

## 功能

- 星空开场、表白文字和相恋时长计时。
- 六种语言：`zh-CN`、`en`、`ja`、`ko`、`fr`、`de`。
- 在 `config.js` 中修改纪念日、背景图片、文案、寄语和故事。
- 无需构建工具，适合部署到 GitHub Pages。

## 本地预览

直接打开 `index.html`，或运行：

```bash
python3 -m http.server 8000
```

然后访问 <http://localhost:8000>。

## 隐私

语言偏好和接受状态只保存在访客自己的浏览器中。公开仓库中的配置对所有人可见，请勿填写敏感信息，并确保图片有权公开使用。

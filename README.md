# 🐷 固体物理刷题

个人备考用的安卓刷题 App，收录《固体理论习题详解》全 72 题。

> ⚠️ 题目内容来自课程习题解答，仅供个人学习使用，请勿用于商业用途。

## 功能

- 📚 72 题，按 11 个章节归类，自动识别题型（简答 / 计算 / 证明）与重复题
- 🧮 KaTeX 公式渲染（离线内置），表格、画图题配图
- 💡 刷题流程：看题干 → 回忆 → 显示解析 → 自评「会 / 模糊 / 不会」
- 🔥 错题本：自动收录「模糊 / 不会」，一键重做
- 🎲 顺序刷题（跳过已掌握）+ 随机刷题
- 📖 题库浏览：章节 / 题型筛选，关键词搜索
- 👉 右滑 / 返回键返回主菜单，左下角水印

## 下载安装

前往 [Releases](../../releases) 页面下载最新的 `app-release.apk`，直接安装即可（允许"未知来源应用"一次）。

> 国内访问 GitHub 较慢的话，可以到 Releases 页面用代理加速链接下载。

## 截图

| 主菜单 | 刷题页 |
| --- | --- |
| ![主菜单](docs/images/home.png) | ![刷题页](docs/images/study.png) |

## 技术栈

- 原生 HTML/CSS/JS 单页应用（`www/`），KaTeX 渲染公式，无框架无后端
- [Capacitor](https://capacitorjs.com) 打包为安卓应用（`android/`）
- 题库由 `tools/parse.py` 从 docx 自动生成：`pandoc → markdown → HTML（--mathjax 保留公式）→ questions.js`
- 图标由 `tools/make_icons.py` 生成全套自适应图标 + 启动屏

## 自己构建 APK

```bash
npm install
npx cap sync android
cd android && ./gradlew assembleRelease
# 产物: android/app/build/outputs/apk/release/app-release.apk
```

需要 JDK 21 和 Android SDK（compileSdk 36）。推送代码后 GitHub Actions 也会自动打包（见 `.github/workflows/build-apk.yml`）。

## 更新题库

替换 docx 后：

```bash
pandoc 你的文档.docx -t markdown --extract-media=build/quiz/media -o build/quiz/questions.md
python3 tools/parse.py   # 注意脚本内路径需按实际目录调整
```

刷题记录（自评、错题本）保存在手机 localStorage，卸载应用才会丢失。

## 签名说明

仓库内置 `quiz-release.keystore`（密码见 `android/app/build.gradle`），仅用于本个人项目的构建签名，保证各版本可覆盖安装。

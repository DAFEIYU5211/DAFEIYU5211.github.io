# 拾光笔记

基于 **Hexo 7 + Tranquilpeak 4.2** 的静态个人博客，通过 GitHub Actions 自动构建并发布到 GitHub Pages。

站点地址：https://DAFEIYU5211.github.io

## 本地使用

```bash
npm ci
npx hexo s          # 本地预览 http://localhost:4000
npx hexo g          # 生成 public/
```

首次搭建或修改主题样式/脚本时，需要先编译主题资源：

```bash
cd themes/tranquilpeak
npm ci
npm run prod
cd ../..
npx hexo g
```

> 注：主题原本依赖 `node-sass`，已替换为纯 JS 的 Dart Sass，因此无需原生编译环境。

## 写文章

在 `source/_posts/` 新建 `.md` 文件，加上 frontmatter：

```yaml
---
title: 文章标题
date: 2026-12-25 16:00:00
description: 文章摘要
tags: [建站, Hexo]
categories: 建站笔记
---
```

然后提交并推送到 `main`，GitHub Actions 会自动构建发布。

## 部署说明

- `.github/workflows/deploy.yml`：推送 `main` 后安装依赖、编译主题资源、运行 `npx hexo g`、发布 `public/` 到 GitHub Pages
- `_config.yml`：站点级配置（`url` 已设为正式域名）
- `themes/tranquilpeak/_config.yml`：主题外观、菜单、侧边栏等配置

## 上线前可替换

1. `_config.yml` 里的 `author`、站点描述
2. `themes/tranquilpeak/_config.yml` 里的侧边栏简介与社交链接
3. `source/avatar.svg`、`source/favicon.svg` 换成自己的头像与图标

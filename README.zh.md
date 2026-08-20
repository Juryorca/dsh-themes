# DSH Themes

[English](README.md) | 中文

为 DeepSeek Harness Web UI 收集的自定义主题，打包为主流 DSH 皮肤包格式。

## 结构

```text
themes/
  <theme-id>/
    package.json
    cordis.patch.yml
    skin.json
    lib/index.js
    lib/client.js
```

每个主题都是主流 DSH 皮肤包：

- `package.json` 声明 `dsh.bundle` 和 `dsh.client`
- `cordis.patch.yml` 插入皮肤加载行
- `skin.json` 保存皮肤元数据
- `lib/client.js` 是浏览器 bundle

## 构建

在本仓库根目录运行：

```bash
node build.mjs
```

它会从每个主题目录里的简单源文件（`theme.css` + `dom.js`）生成 `package.json`、`cordis.patch.yml`、`skin.json` 和 `lib/client.js`。

## 安装

使用 DSH 命令安装主题：

```bash
dsh plugin --profile web add -w /path/to/dsh-themes/themes/isaac-basement
```

或者通过 `dsh-custom-theme-import` 导入本仓库。

## 为什么部分图标使用 DSH 原版

以下图标有意保留为 DSH 原版，而不是自定义 Isaac 图标：

- 设置页导航图标（General、My Themes 等）
- Workspaces 搜索按钮
- Workspaces 右侧两个按钮（视图选项 / 添加工作区）

原因：DSH 的 UI 类名是哈希类，会随版本变化。通过哈希类替换这些图标不稳定，曾导致设置页导航图标消失（要打开 DevTools 触发重绘才出现）。对于没有稳定语义选择器（`data-slot`、`role`、`aria-label`）的图标，主题选择保留 DSH 原版，避免弄坏界面。

## 主题列表

- `isaac-basement` — Isaac Basement 工作区主题。

# DSH Themes

[English](README.md) | 中文

为 DeepSeek Harness Web UI 收集的自定义主题，打包为标准 DSH 皮肤包。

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

每个主题都是标准 DSH 皮肤包：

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

使用标准 DSH 命令安装主题：

```bash
dsh plugin --profile web add -w /path/to/dsh-themes/themes/isaac-basement
```

或者通过 `dsh-custom-theme-import` 导入本仓库。

## 主题列表

- `isaac-basement` — Isaac Basement 工作区主题。

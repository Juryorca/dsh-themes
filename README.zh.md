# DSH Themes

[English](README.md) | 中文

为 DeepSeek Harness Web UI 收集的自定义主题集合，配合 `dsh-custom-theme-import` 使用。

## 结构

```text
themes/
  <theme-id>/
    theme.json
    theme.css
    dom.js
```

每个主题目录都是路径式主题项目：

- `theme.json` 声明 `cssFile` / `domFile`
- `theme.css` 是样式文件
- `dom.js` 是可选的 DOM 行为

## 使用

1. 安装 `dsh-custom-theme-import`。
2. 在 **设置 → 我的主题 → 添加主题** 中填写本地路径：

```text
/path/to/dsh-themes/themes/isaac-basement
```

或者直接在插件里通过 GitHub 链接导入本仓库。

## 主题列表

- `isaac-basement` — Isaac Basement 工作区主题。

# DSH Themes

Collection of my custom themes for DeepSeek Harness Web UI, designed for
`dsh-custom-theme-import`.

## Structure

```text
themes/
  <theme-id>/
    theme.json
    theme.css
    dom.js
```

Each theme directory is a path-based theme project:

- `theme.json` declares `cssFile` / `domFile`
- `theme.css` is the stylesheet
- `dom.js` is optional DOM behavior

## Use

1. Install `dsh-custom-theme-import`.
2. In **我的主题** → **添加主题**, add a local path:

```text
/path/to/dsh-themes/themes/isaac-basement
```

or import this repository via GitHub link in the plugin.

## Themes

- `isaac-basement` — Isaac Basement workspace theme.

# DSH Themes

English | [中文](README.zh.md)

Collection of custom DSH Web themes, packaged in the mainstream DSH skin package format.

## Structure

```text
themes/
  <theme-id>/
    package.json
    cordis.patch.yml
    skin.json
    lib/index.js
    lib/client.js
```

Each theme is a mainstream DSH skin package:

- `package.json` declares `dsh.bundle` and `dsh.client`
- `cordis.patch.yml` inserts the skin loader row
- `skin.json` carries skin metadata
- `lib/client.js` is the browser bundle

## Build

Run from this repository root:

```bash
node build.mjs
```

This generates `package.json`, `cordis.patch.yml`, `skin.json`, and
`lib/client.js` from the simple source files (`theme.css` + `dom.js`) kept in
each theme directory.

## Install

Install a theme with the DSH command:

```bash
dsh plugin --profile web add -w /path/to/dsh-themes/themes/isaac-basement
```

Or import this repository in `dsh-custom-theme-import`.

## Why some icons use the DSH originals

Some icons are intentionally left as DSH's original icons instead of custom
Isaac sprites:

- Settings section icons (General, My Themes, etc.)
- The workspace search button
- The two workspace header buttons (view options / add workspace)

DSH's UI class names are hashed and change between updates. Replacing those
icons through hashed selectors was fragile and caused the settings nav icons
to disappear until a repaint. For icons without a stable semantic selector
(`data-slot`, `role`, `aria-label`), the theme now keeps the original DSH
icon rather than risk breaking the UI.

## Themes

- `isaac-basement` — Isaac Basement workspace theme.

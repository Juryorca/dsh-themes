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

## Themes

- `isaac-basement` — Isaac Basement workspace theme.

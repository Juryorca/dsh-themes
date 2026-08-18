#!/usr/bin/env node
// Build mainstream DSH skin packages from simple theme sources.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const themesDir = join(root, 'themes')

for (const id of readdirSync(themesDir)) {
  const dir = join(themesDir, id)
  if (!existsSync(join(dir, 'theme.css'))) continue
  const css = readFileSync(join(dir, 'theme.css'), 'utf8')
  const dom = existsSync(join(dir, 'dom.js')) ? readFileSync(join(dir, 'dom.js'), 'utf8').trim() : '() => {}'
  const pkgName = `dsh-theme-${id}`
  const rowId = `ui-theme-${id}`

  mkdirSync(join(dir, 'lib'), { recursive: true })

  writeFileSync(join(dir, 'package.json'), JSON.stringify({
    name: pkgName,
    version: '0.1.0',
    description: `DSH theme: ${id}`,
    type: 'module',
    main: 'lib/index.js',
    exports: {
      '.': './lib/index.js',
      './client': './lib/client.js',
      './package.json': './package.json',
    },
    files: ['lib', 'skin.json', 'cordis.patch.yml'],
    dsh: {
      bundle: { patch: './cordis.patch.yml' },
      client: { inject: [], platform: 'web' },
    },
    license: 'MIT',
  }, null, 2) + '\n')

  writeFileSync(join(dir, 'cordis.patch.yml'), `- insert:\n    - id: ${rowId}\n      name: '${pkgName}'\n`)

  writeFileSync(join(dir, 'skin.json'), JSON.stringify({
    id,
    name: id,
    nameEn: id,
    author: 'Juryorca',
    description: `DSH theme: ${id}`,
    package: pkgName,
    wiring: { id: rowId, bundleWired: false },
    bodyAttr: `data-dsh-${id}`,
    order: 1,
  }, null, 2) + '\n')

  writeFileSync(join(dir, 'lib', 'index.js'), `export function apply() {}\n`)

  const client = `window.__ModuleLoader__.load({
\tid: ${JSON.stringify(pkgName)},
\tfactory: (require) => {
\t\tvar module = { exports: {} };
\t\tvar exports = module.exports;
\t\tObject.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
\t\tconst CSS = ${JSON.stringify(css)};
\t\tfunction apply(ctx) {
\t\t\tconst style = document.createElement("style");
\t\t\tstyle.dataset.plugin = ${JSON.stringify(pkgName)};
\t\t\tstyle.dataset.pluginCss = ${JSON.stringify(pkgName + '/theme')};
\t\t\tstyle.textContent = CSS;
\t\t\tdocument.head.appendChild(style);
\t\t\tconst result = (${dom})(ctx);
\t\t\tctx.effect(() => () => { style.remove(); if (typeof result === "function") result(); }, ${JSON.stringify('ui-theme-' + id + ': apply')});
\t\t}
\t\texports.apply = apply;
\t\treturn module.exports;
\t}
});
`
  writeFileSync(join(dir, 'lib', 'client.js'), client)
  console.log('built', id)
}

import { build } from 'esbuild'
import { readFileSync as read, writeFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
const bundle = await build({
  entryPoints: ['src/main.ts'],
  bundle: true,
  format: 'iife',
  minify: true,
  write: false,
  loader: { '.css': 'empty' },
  define: { 'import.meta.env.PROD': 'false' },
})
const data = (file, mime) =>
  'data:' + mime + ';base64,' + read(file).toString('base64')
const css = read(
  'dist/assets/' + readdirSync('dist/assets').find((x) => x.endsWith('.css')),
  'utf8',
).replace(/url\(([^)]+)\)/g, (_, p) => {
  const ext = p.split('.').pop()
  return (
    'url(' +
    data(
      resolve('dist/assets', p),
      (ext.startsWith('woff') ? 'font/' : 'image/') + ext,
    ) +
    ')'
  )
})
const script = bundle.outputFiles[0].text.replace(/\.\/([0-8])\.mp3/g, (_, i) =>
  data('public/' + i + '.mp3', 'audio/mpeg'),
)
const js = script
  .replace(/\.\/([a-z0-9-]+\.(?:glb|obj))/g, (_, file) =>
    data('public/' + file, 'application/octet-stream'),
  )
  .replace(/\.\/([a-z0-9-]+)\.webp/g, (_, n) =>
    data('public/' + n + '.webp', 'image/webp'),
  )
const notices = readdirSync('public/licenses')
  .map((f) => read('public/licenses/' + f, 'utf8'))
  .join('\n')
writeFileSync(
  'Mile-and-Monsoon.html',
  read('index.html', 'utf8')
    .replace('</head>', () => '<style>' + css + '</style></head>')
    .replace(/<script.*<\/script>/, () => '<script>' + js + '</script>') +
    '<!--' +
    notices +
    '-->',
)

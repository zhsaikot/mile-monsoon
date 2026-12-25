import { cpSync, writeFileSync, readdirSync, existsSync } from 'node:fs'

const redirect = `const url = new URL('play.html', location.href)
url.search = location.search
location.replace(url.href)
`
cpSync('dist', 'docs', { recursive: true })
for (const hash of [
  'CLljSrcl',
  'DC49SVJZ',
  'BIg8zsGM',
  'Dc9gcJpF',
  'eYwMbzAs',
]) {
  writeFileSync('docs/assets/index-' + hash + '.js', redirect)
}
// Retain old stylesheet URLs and replace superseded single-file entry points
// with redirects so a stale HTML document can still reach the current build.
for (const file of readdirSync('docs/assets')) {
  if (/^index-[\w-]{8}\.js$/.test(file) && !existsSync('dist/assets/' + file))
    writeFileSync('docs/assets/' + file, redirect)
}
writeFileSync('docs/.nojekyll', '')

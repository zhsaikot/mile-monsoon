import { cpSync, writeFileSync, readdirSync, unlinkSync } from 'node:fs'
// Remove only obsolete Vite bundles from the last release.
import { existsSync } from 'node:fs'
if (existsSync('docs/assets')) {
  for (const name of readdirSync('docs/assets')) {
    if (
      /-[\w-]{8}\.(js|css|woff2?)$/.test(name) &&
      !existsSync('dist/assets/' + name)
    )
      unlinkSync('docs/assets/' + name)
  }
}
cpSync('dist', 'docs', { recursive: true })
writeFileSync('docs/.nojekyll', '')

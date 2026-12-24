import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'

const root = process.cwd()
const skipped = new Set(['node_modules', 'dist', '.git'])

const markdownFiles = (dir: string): string[] =>
  readdirSync(dir).flatMap((entry) => {
    if (skipped.has(entry)) return []
    const path = join(dir, entry)
    if (statSync(path).isDirectory()) return markdownFiles(path)
    return entry.endsWith('.md') ? [path] : []
  })

const broken: string[] = []

for (const file of markdownFiles(root)) {
  // Links inside code are examples, not references.
  const text = readFileSync(file, 'utf8')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`\n]*`/g, '')
  for (const match of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    const target = match[1]?.split('#')[0]
    if (!target || /^[a-z]+:/i.test(target)) continue
    const path = resolve(dirname(file), target)
    // Company-root links leave this repo and do not resolve in a standalone checkout.
    if (relative(root, path).startsWith('..')) continue
    if (!existsSync(path)) broken.push(`${relative(root, file)}: ${target}`)
  }
}

for (const link of broken) console.error(`broken link  ${link}`)
if (broken.length > 0) process.exit(1)
console.log('All relative links resolve.')

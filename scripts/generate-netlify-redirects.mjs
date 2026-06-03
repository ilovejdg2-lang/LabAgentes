import { writeFileSync, mkdirSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const backend = (process.env.VITE_API_URL ?? '').trim().replace(/\/$/, '')

if (!backend) {
  if (process.env.NETLIFY === 'true') {
    console.error('VITE_API_URL is required in Netlify environment variables')
    process.exit(1)
  }
  writeFileSync(join(root, 'public', '_redirects'), '/*    /index.html   200\n', 'utf8')
  process.exit(0)
}

const content = [
  `/api/*  ${backend}/api/:splat  200!`,
  `/login  ${backend}/login  200!`,
  '/*      /index.html  200',
  '',
].join('\n')

const outPath = join(root, 'public', '_redirects')
mkdirSync(dirname(outPath), { recursive: true })
writeFileSync(outPath, content, 'utf8')

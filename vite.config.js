import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { mkdirSync, writeFileSync } from 'node:fs'

process.env.APP_BUILD_ID ||= process.env.GITHUB_SHA?.slice(0, 12) || String(Date.now())
const buildId = process.env.APP_BUILD_ID

const brandSlugs = ['avacha', 'korsakov', 'krasnoe-zoloto']
const brandSlugsEn = ['avacha', 'korsakov', 'red-gold']
const redirected = ['/products/red-gold', '/en/products/krasnoe-zoloto'] // перенаправления из src/main.js, страницы для них не нужны
const pressSlugs = ['avacha-lightly-salted-line']

export default defineConfig({
  base: process.env.BASE_PATH || '/',
  build: { cssCodeSplit: false }, // один файл стилей вместо трёх блокирующих запросов
  define: { __APP_BUILD_ID__: JSON.stringify(buildId) },
  plugins: [
    vue(),
    {
      name: 'app-build-version',
      closeBundle() {
        mkdirSync('dist', { recursive: true })
        writeFileSync('dist/version.json', JSON.stringify({ build: buildId }) + '\n')
      },
    },
  ],
  ssgOptions: {
    script: 'async',
    formatting: 'minify',
    dirStyle: 'nested',
    crittersOptions: false,
    includedRoutes(paths) {
      const fixed = paths.filter((p) => !p.includes(':') && !p.includes('*') && !p.endsWith('.html') && !redirected.includes(p))
      return [
        ...fixed,
        ...brandSlugs.map((s) => `/products/${s}`),
        ...brandSlugsEn.map((s) => `/en/products/${s}`),
        ...pressSlugs.map((s) => `/press/${s}`),
        ...pressSlugs.map((s) => `/en/press/${s}`),
      ]
    },
  },
})

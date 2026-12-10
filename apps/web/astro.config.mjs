import { defineConfig } from 'astro/config'
import node from '@astrojs/node'

export default defineConfig({
  site: 'https://nskpereezd.ru',
  trailingSlash: 'always',
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  server: { port: 4100, host: '127.0.0.1' },
})

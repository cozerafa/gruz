const fs = require('fs')

const loadEnvFile = (filePath) => {
  const env = {}

  try {
    const content = fs.readFileSync(filePath, 'utf8')

    content.split(/\r?\n/).forEach((line) => {
      const trimmed = line.trim()

      if (!trimmed || trimmed.startsWith('#')) return

      const separatorIndex = trimmed.indexOf('=')

      if (separatorIndex <= 0) return

      const key = trimmed.slice(0, separatorIndex).trim()
      const value = trimmed.slice(separatorIndex + 1).trim()

      if (!key) return

      env[key] = value
    })
  } catch {
    // Fail-safe: PM2 can still start process without file vars.
  }

  return env
}

module.exports = {
  apps: [
    {
      name: 'strapi',
      cwd: '/opt/gruz/apps/cms',
      script: 'npm',
      args: 'run start',
      env_file: '/opt/gruz/env/strapi.env',
      env: loadEnvFile('/opt/gruz/env/strapi.env'),
    },
    {
      name: 'astro',
      cwd: '/opt/gruz/apps/web',
      // Для SSR Astro запуск через Node entrypoint сборки.
      script: 'node',
      args: './dist/server/entry.mjs',
      env_file: '/opt/gruz/env/web.env',
      env: loadEnvFile('/opt/gruz/env/web.env'),
    },
  ],
}

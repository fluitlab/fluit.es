import { execFile } from 'node:child_process'
import { existsSync } from 'node:fs'
import { promisify } from 'node:util'
import { preview } from 'vite'

const chromeCandidates = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
]

const findChrome = () => {
  const chrome = process.env.CHROME_PATH ?? chromeCandidates.find(existsSync)
  if (!chrome) {
    throw new Error('No encuentro Chrome para imprimir el folleto. Indica su ruta en CHROME_PATH.')
  }
  return chrome
}

export const printBrochure = async (root, pdfPath) => {
  const chrome = findChrome()
  const server = await preview({
    root,
    configFile: false,
    logLevel: 'error',
    preview: { port: 4180, strictPort: false },
  })

  try {
    const [origin] = server.resolvedUrls.local
    await promisify(execFile)(chrome, [
      '--headless',
      '--disable-gpu',
      '--no-sandbox',
      '--no-pdf-header-footer',
      '--virtual-time-budget=10000',
      `--print-to-pdf=${pdfPath}`,
      new URL('folleto', origin).href,
    ])
  } finally {
    await server.close()
  }
}

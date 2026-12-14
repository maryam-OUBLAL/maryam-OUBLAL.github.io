// Injecte le HTML pré-rendu de la page dans dist/index.html (meilleur affichage initial et SEO).
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const ssrDir = resolve('dist-ssr')
const { render } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href)
const indexPath = resolve('dist/index.html')
const template = readFileSync(indexPath, 'utf-8')
const marker = '<div id="root"></div>'
if (!template.includes(marker)) throw new Error('Balise <div id="root"></div> introuvable dans dist/index.html')
writeFileSync(indexPath, template.replace(marker, `<div id="root">${render()}</div>`))
rmSync(ssrDir, { recursive: true, force: true })
console.log('✓ HTML pré-rendu injecté dans dist/index.html')

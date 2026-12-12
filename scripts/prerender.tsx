import { readFileSync, writeFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import App from '../src/App'

const output = new URL('../dist/index.html', import.meta.url)
const html = readFileSync(output, 'utf8')
const shell = '<div id="root"></div>'
if (!html.includes(shell)) throw new Error('The prerender target is missing.')

const page = renderToString(createElement(App))
writeFileSync(output, html.replace(shell, () => `<div id="root">${page}</div>`))

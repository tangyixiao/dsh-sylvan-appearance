import { readFileSync, writeFileSync } from 'node:fs'

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8')
const indent = (content) => content.trim().split('\n').map((line) => line ? '    ' + line : '').join('\n')
const source = ['themes.js', 'controller.js', 'settings.js', 'client.css']
  .map((file) => read('./src/' + file))
const preset = JSON.parse(read('./src/sylvan.json'))
const stock = JSON.parse(read('./src/stock.json'))
const body = [
  "const React = require('react')",
  'const sylvan = ' + JSON.stringify(preset, null, 2),
  'const stockPalettes = ' + JSON.stringify(stock, null, 2),
  'const settingsCSS = ' + JSON.stringify(source.pop()),
  ...source,
  "return { name: 'dsh-sylvan-appearance', inject: ['theme', 'slots', 'configForms'], apply }",
].join('\n\n')
writeFileSync(new URL('./client.js', import.meta.url), `window.__ModuleLoader__.load({
  id: 'dsh-sylvan-appearance',
  factory(require) {
${indent(body)}
  },
})
`)

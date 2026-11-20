const format = 'dsh-appearance/v1'
const maxFileBytes = 16 * 1024
const maxThemes = 32
const stockIds = new Set(['system', 'light', 'dark'])
const fontTokens = ['--dsw-font-family', '--ds-font-family-code']
const codeFields = [
  ['--shiki-foreground', '代码正文'],
  ['--shiki-token-keyword', '关键字'],
  ['--shiki-token-function', '函数'],
  ['--shiki-token-constant', '常量'],
  ['--shiki-token-string', '字符串'],
  ['--shiki-token-comment', '注释'],
  ['--shiki-token-parameter', '参数'],
  ['--shiki-token-punctuation', '标点'],
  ['--shiki-token-string-expression', '字符串插值'],
  ['--shiki-token-link', '代码链接'],
]
const basicFields = [
  ['--dsw-alias-bg-base', '背景'],
  ['--dsw-alias-label-primary', '前景'],
  ['--dsw-alias-brand-primary', '强调色'],
  ['--dsw-alias-border-l1', '边框'],
]
const allowedTokens = new Set(Object.keys(sylvan.tokens))
const isHex = (value) => typeof value === 'string' && /^#[\da-f]{6}$/i.test(value)
const validFonts = (value) => typeof value === 'string' && value.length <= 240
  && value.split(',').every((family) => /^(["']?)[\p{L}\p{N} ._+-]+\1$/u.test(family.trim()))
const validId = (value) => typeof value === 'string' && /^[a-z0-9][a-z0-9._:-]{0,95}$/.test(value)
const validNativeId = (value) => typeof value === 'string' && value.length > 0 && value.length <= 160
  && !/[\u0000-\u001f\u007f]/.test(value)
const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value)

function normalizeTheme(value) {
  if (!isObject(value) || typeof value.name !== 'string') throw new Error('主题需要名称。')
  const name = value.name.trim()
  if (!name || name.length > 60 || /[\u0000-\u001f\u007f]/.test(name)) {
    throw new Error('主题名称须为 1–60 个可显示字符。')
  }
  const { colorScheme } = value
  if (colorScheme !== 'light' && colorScheme !== 'dark') throw new Error('主题需要浅色或深色底色。')
  if (!isObject(value.tokens)) throw new Error('主题文件缺少配色。')
  const tokens = {}
  for (const [key, val] of Object.entries(value.tokens)) {
    if (!allowedTokens.has(key)) throw new Error('主题包含无法识别的配色项。')
    if (fontTokens.includes(key)) {
      if (val === '') continue
      if (!validFonts(val)) throw new Error('字体请填写名称，多个字体用逗号分隔。')
      tokens[key] = val.trim()
    } else {
      if (!isHex(val)) throw new Error('颜色请使用六位十六进制值，例如 #4FA66B。')
      tokens[key] = val.toLowerCase()
    }
  }
  return { name, colorScheme, tokens }
}

function importTheme(text) {
  let payload
  try { payload = JSON.parse(text) } catch { throw new Error('文件不是有效的 JSON。') }
  if (payload?.format !== format) throw new Error('请选择从 DSH 外观导出的主题文件。')
  return normalizeTheme(payload)
}

function decodeLibrary(content) {
  if (!content) return { version: 1, active: null, original: null, saved: [] }
  const raw = JSON.parse(content)
  if (!isObject(raw) || raw.version !== 1 || !Array.isArray(raw.saved)
    || raw.saved.length > maxThemes || (raw.active !== null && !validId(raw.active))
    || (raw.original !== null && !validNativeId(raw.original))) {
    throw new Error('无法读取已保存的主题。')
  }
  const ids = new Set()
  const saved = raw.saved.map(({ id, ...theme }) => {
    if (!validId(id) || !id.startsWith('custom:') || ids.has(id)) throw new Error('自定义主题 ID 无效。')
    ids.add(id)
    return { id, ...normalizeTheme(theme) }
  })
  return { version: 1, active: raw.active, original: raw.original, saved }
}

const { light: lightTokens, dark: darkTokens } = stockPalettes

function stockThemes(scheme) {
  const dark = { id: 'dark', name: '深色', colorScheme: 'dark', tokens: darkTokens }
  const light = { id: 'light', name: '浅色', colorScheme: 'light', tokens: lightTokens }
  return [{ ...(scheme === 'dark' ? dark : light), id: 'system', name: '跟随系统' }, light, dark]
}

function previewTokens(theme) {
  return {
    ...(theme.colorScheme === 'dark' ? darkTokens : lightTokens),
    ...Object.fromEntries(Object.entries(theme.tokens).filter(([key, value]) =>
      fontTokens.includes(key) ? validFonts(value) : isHex(value))),
  }
}

function colorChannels(hex) {
  return [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16))
}

function shiftColor(original, oldValue, newValue) {
  const before = colorChannels(oldValue)
  const after = colorChannels(newValue)
  const values = colorChannels(original).map((value, index) =>
    Math.max(0, Math.min(255, value + after[index] - before[index])))
  return '#' + values.map((value) => value.toString(16).padStart(2, '0')).join('')
}

function buttonInk(value) {
  const [r, g, b] = colorChannels(value).map((component) => {
    const channel = component / 255
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b >= 0.179 ? '#000000' : '#ffffff'
}

const relatedTokens = {
  '--dsw-alias-bg-base': /^(--dsw-alias-(bg-layer-|bg-overlay|interactive-bg-|markdown-code-block|markdown-inline-code|markdown-tag)|--dsw-specific-(sidebar-fill|sidebar-nav-item-hover|input-major|bubble)|--shiki-background)/,
  '--dsw-alias-label-primary': /^--dsw-alias-label-(primary-bluish|secondary|tertiary)$/,
  '--dsw-alias-brand-primary': /^--dsw-(alias-(brand-text|link|state-business|button-primary)|specific-sidebar-nav-item-active)/,
  '--dsw-alias-border-l1': /^--dsw-alias-border-l[23]$/,
}

function setThemeToken(theme, key, value) {
  const tokens = { ...theme.tokens }
  const group = relatedTokens[key]
  const before = previewTokens(theme)
  if (group && isHex(value)) {
    for (const [related, color] of Object.entries(before)) {
      if (group.test(related)) tokens[related] = shiftColor(color, before[key], value)
    }
  }
  if (key === '--dsw-alias-brand-primary' && isHex(value)) {
    tokens['--dsw-alias-label-primary-foreground'] = buttonInk(value)
  }
  tokens[key] = value
  return { ...theme, tokens }
}

window.__ModuleLoader__.load({
  id: 'dsh-sylvan-appearance',
  factory(require) {
    const React = require('react')

    const sylvan = {
      "name": "Sylvan · 松雨",
      "colorScheme": "dark",
      "tokens": {
        "--dsw-alias-bg-base": "#0f0f11",
        "--dsw-alias-bg-layer-1": "#18191b",
        "--dsw-alias-bg-layer-2": "#202124",
        "--dsw-alias-bg-layer-3": "#26272b",
        "--dsw-alias-bg-overlay": "#26272b",
        "--dsw-alias-border-l1": "#27282c",
        "--dsw-alias-border-l2": "#35373c",
        "--dsw-alias-border-l3": "#46494f",
        "--dsw-alias-label-primary": "#e3e4e6",
        "--dsw-alias-label-primary-bluish": "#e3e4e6",
        "--dsw-alias-label-primary-foreground": "#0f0f11",
        "--dsw-alias-label-secondary": "#a7aab1",
        "--dsw-alias-label-tertiary": "#82858d",
        "--dsw-alias-brand-primary": "#4fa66b",
        "--dsw-alias-brand-text": "#75bd8a",
        "--dsw-alias-link": "#75bd8a",
        "--dsw-alias-state-business-primary": "#4fa66b",
        "--dsw-alias-state-business-tertiary": "#21392a",
        "--dsw-alias-state-success-primary": "#69c967",
        "--dsw-alias-state-error-primary": "#ff7e78",
        "--dsw-alias-interactive-bg-hover": "#232529",
        "--dsw-alias-interactive-bg-active": "#23372a",
        "--dsw-alias-button-primary-fill": "#4fa66b",
        "--dsw-alias-button-primary-hover": "#63b67c",
        "--dsw-alias-markdown-code-block": "#18191b",
        "--dsw-alias-markdown-code-block-banner": "#202124",
        "--dsw-alias-markdown-inline-code": "#232529",
        "--dsw-alias-markdown-tag": "#232529",
        "--dsw-specific-bubble": "#202124",
        "--dsw-specific-input-major": "#18191b",
        "--dsw-specific-sidebar-fill": "#131416",
        "--dsw-specific-sidebar-nav-item-active": "#1c3024",
        "--dsw-specific-sidebar-nav-item-active-accent": "#21392a",
        "--dsw-specific-sidebar-nav-item-hover": "#232529",
        "--shiki-foreground": "#CCCCCC",
        "--shiki-background": "#18191b",
        "--shiki-token-constant": "#b5cea8",
        "--shiki-token-string": "#ce9178",
        "--shiki-token-comment": "#6A9955",
        "--shiki-token-keyword": "#C586C0",
        "--shiki-token-parameter": "#9CDCFE",
        "--shiki-token-function": "#DCDCAA",
        "--shiki-token-string-expression": "#ce9178",
        "--shiki-token-punctuation": "#CCCCCC",
        "--shiki-token-link": "#9CDCFE",
        "--dsw-font-family": "Segoe UI Variable, Microsoft YaHei UI, Segoe UI, sans-serif",
        "--ds-font-family-code": "JetBrainsMonoNL Nerd Font Mono, JetBrainsMonoNL NFM, Consolas, monospace"
      }
    }

    const stockPalettes = {
      "light": {
        "--dsw-alias-bg-base": "#ffffff",
        "--dsw-alias-bg-layer-1": "#ffffff",
        "--dsw-alias-bg-layer-2": "#ffffff",
        "--dsw-alias-bg-layer-3": "#ffffff",
        "--dsw-alias-bg-overlay": "#e9ecf2",
        "--dsw-alias-border-l1": "#f5f5f5",
        "--dsw-alias-border-l2": "#e6e6e6",
        "--dsw-alias-border-l3": "#e0e0e0",
        "--dsw-alias-label-primary": "#0f1115",
        "--dsw-alias-label-primary-bluish": "#0e3074",
        "--dsw-alias-label-primary-foreground": "#ffffff",
        "--dsw-alias-label-secondary": "#61666b",
        "--dsw-alias-label-tertiary": "#81858c",
        "--dsw-alias-brand-primary": "#0f1115",
        "--dsw-alias-brand-text": "#0f1115",
        "--dsw-alias-link": "#4176e6",
        "--dsw-alias-state-business-primary": "#4176e6",
        "--dsw-alias-state-business-tertiary": "#e4edfd",
        "--dsw-alias-state-success-primary": "#22c55e",
        "--dsw-alias-state-error-primary": "#ec1313",
        "--dsw-alias-button-primary-fill": "#0f1115",
        "--dsw-alias-button-primary-hover": "#43454a",
        "--dsw-alias-markdown-code-block": "#f9fafb",
        "--dsw-alias-markdown-code-block-banner": "#f9fafb",
        "--dsw-alias-markdown-inline-code": "#fafafa",
        "--dsw-alias-markdown-tag": "#f1f3f5",
        "--dsw-specific-bubble": "#edf3fe",
        "--dsw-specific-input-major": "#ffffff",
        "--dsw-specific-sidebar-fill": "#f9fafb",
        "--dsw-specific-sidebar-nav-item-active": "#ebeef2",
        "--dsw-specific-sidebar-nav-item-active-accent": "#e4edfd",
        "--shiki-foreground": "#0f1115",
        "--shiki-background": "#f9fafb",
        "--shiki-token-constant": "#1c7ed6",
        "--shiki-token-string": "#2f9e44",
        "--shiki-token-comment": "#868e96",
        "--shiki-token-keyword": "#d6336c",
        "--shiki-token-parameter": "#e8590c",
        "--shiki-token-function": "#6741d9",
        "--shiki-token-string-expression": "#2b8a3e",
        "--shiki-token-punctuation": "#495057",
        "--shiki-token-link": "#1971c2"
      },
      "dark": {
        "--dsw-alias-bg-base": "#151517",
        "--dsw-alias-bg-layer-1": "#232324",
        "--dsw-alias-bg-layer-2": "#2c2c2e",
        "--dsw-alias-bg-layer-3": "#353638",
        "--dsw-alias-bg-overlay": "#61666b",
        "--dsw-alias-border-l1": "#232325",
        "--dsw-alias-border-l2": "#313133",
        "--dsw-alias-border-l3": "#3a3a3c",
        "--dsw-alias-label-primary": "#f9fafb",
        "--dsw-alias-label-primary-bluish": "#f9fafb",
        "--dsw-alias-label-primary-foreground": "#0f1115",
        "--dsw-alias-label-secondary": "#cfd3d6",
        "--dsw-alias-label-tertiary": "#adb2b8",
        "--dsw-alias-brand-primary": "#f9fafb",
        "--dsw-alias-brand-text": "#f9fafb",
        "--dsw-alias-link": "#7aaaff",
        "--dsw-alias-state-business-primary": "#7aaaff",
        "--dsw-alias-state-business-tertiary": "#34415b",
        "--dsw-alias-state-success-primary": "#22c55e",
        "--dsw-alias-state-error-primary": "#f25a5a",
        "--dsw-alias-button-primary-fill": "#f9fafb",
        "--dsw-alias-button-primary-hover": "#ebeef2",
        "--dsw-alias-markdown-code-block": "#1b1b1c",
        "--dsw-alias-markdown-code-block-banner": "#2c2c2e",
        "--dsw-alias-markdown-inline-code": "#292929",
        "--dsw-alias-markdown-tag": "#2c2c2e",
        "--dsw-specific-bubble": "#2c2c2e",
        "--dsw-specific-input-major": "#2c2c2e",
        "--dsw-specific-sidebar-fill": "#1b1b1c",
        "--dsw-specific-sidebar-nav-item-active": "#43454a",
        "--dsw-specific-sidebar-nav-item-active-accent": "#353638",
        "--shiki-foreground": "#f9fafb",
        "--shiki-background": "#1b1b1c",
        "--shiki-token-constant": "#4dabf7",
        "--shiki-token-string": "#69db7c",
        "--shiki-token-comment": "#adb5bd",
        "--shiki-token-keyword": "#faa2c1",
        "--shiki-token-parameter": "#ffa94d",
        "--shiki-token-function": "#b197fc",
        "--shiki-token-string-expression": "#8ce99a",
        "--shiki-token-punctuation": "#ced4da",
        "--shiki-token-link": "#74c0fc"
      }
    }

    const settingsCSS = ".da-settings {\n  --da-ink: var(--dsw-alias-label-primary, #e3e4e6);\n  --da-muted: var(--dsw-alias-label-secondary, #a7aab1);\n  --da-base: var(--dsw-alias-bg-base, #0f0f11);\n  --da-surface: var(--dsw-alias-bg-layer-1, #18191b);\n  --da-line: var(--dsw-alias-border-l1, #27282c);\n  --da-accent: var(--dsw-alias-brand-primary, #4fa66b);\n  --da-on-accent: var(--dsw-alias-label-primary-foreground, #fff);\n  color: var(--da-ink);\n  container-type: inline-size;\n  min-width: 0;\n  padding-bottom: 12px;\n}\n\n.da-settings :is(h2, h3, h4, p) { margin: 0; }\n.da-settings h2 { font-size: 24px; line-height: 1.3; font-weight: 650; }\n.da-settings h3 { font-size: 15px; font-weight: 650; }\n.da-settings h4 { font-size: 13px; font-weight: 650; }\n.da-header, .da-footer, .da-edit-heading, .da-theme-title {\n  display: flex; min-width: 0; align-items: center; justify-content: space-between; gap: 10px;\n}\n.da-header { margin-bottom: 24px; flex-wrap: wrap; }\n.da-actions { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }\n.da-button, .da-theme {\n  appearance: none; border: 1px solid var(--da-line); background: var(--da-base); color: var(--da-ink);\n  border-radius: 8px; font: inherit; cursor: pointer;\n}\n.da-button { padding: 6px 11px; min-height: 35px; font-size: 13px; }\n.da-button:hover:not(:disabled), .da-theme:hover:not(:disabled) { border-color: var(--da-accent); }\n.da-primary {\n  background: var(--da-accent); color: var(--da-on-accent); border-color: var(--da-accent); font-weight: 650;\n}\n.da-settings :is(button, input, summary):focus-visible {\n  outline: 2px solid var(--da-accent); outline-offset: 2px;\n}\n.da-settings button:disabled { opacity: .55; cursor: default; }\n.da-notice { margin: 0 0 14px !important; color: var(--da-muted); font-size: 13px; }\n.da-notice[role=alert] { color: var(--dsw-alias-state-error-primary, #ff7e78); }\n.da-themes {\n  display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px;\n  margin-top: 12px; padding-bottom: 21px; border-bottom: 1px solid var(--da-line);\n}\n.da-theme { min-width: 0; padding: 8px; background: var(--da-surface); text-align: left; }\n.da-theme[aria-pressed=true] { border-color: var(--da-accent); }\n.da-thumbnail { height: 44px; border-radius: 5px; display: block; position: relative; background: var(--da-card-background); }\n.da-thumbnail.da-system { background: linear-gradient(90deg, #eaeef0 50%, #151619 50%); }\n.da-thumbnail i { display: block; position: absolute; border-radius: 3px; }\n.da-thumbnail i:nth-child(1) { width: 17%; left: 6%; top: 13%; height: 74%; background: var(--da-card-sidebar); }\n.da-thumbnail i:nth-child(2) { width: 36%; left: 31%; top: 22%; height: 4px; background: var(--da-card-accent); }\n.da-thumbnail i:nth-child(3), .da-thumbnail i:nth-child(4) {\n  width: 50%; left: 31%; top: 47%; height: 3px; background: var(--da-card-line); opacity: .42;\n}\n.da-thumbnail i:nth-child(4) { width: 32%; top: 66%; }\n.da-theme-title { margin-top: 8px; font-size: 13px; font-weight: 550; gap: 4px; }\n.da-theme-title > :first-child { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.da-current {\n  position: absolute; right: 7px; top: 3px; display: grid; place-items: center;\n  background: var(--da-card-accent); color: var(--da-on-accent);\n  width: 18px; height: 18px; border-radius: 50%; font-size: 12px; font-weight: 700;\n}\n.da-theme-title .da-short-title { display: none; }\n.da-edit-heading { margin: 17px 0 10px; }\n.da-edit-heading > span { font-size: 12px; color: var(--da-muted); overflow-wrap: anywhere; text-align: end; }\n.da-workspace { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 14px; }\n.da-editor, .da-preview { border: 1px solid var(--da-line); border-radius: 10px; min-width: 0; margin: 0; }\n.da-editor { padding: 16px; background: var(--da-surface); }\n.da-editor-start { display: flex; flex-direction: column; gap: 14px; align-items: flex-start; }\n.da-editor-start strong { overflow-wrap: anywhere; }\n.da-text-field, .da-field-label { display: block; }\n.da-field-label { font-size: 13px; color: var(--da-muted); margin-bottom: 5px; }\n.da-text-field input, .da-color-control {\n  box-sizing: border-box; width: 100%; min-width: 0; border: 1px solid var(--da-line);\n  border-radius: 7px; color: var(--da-ink); background: var(--da-base);\n}\n.da-text-field input { padding: 8px 10px; min-height: 36px; font: inherit; font-size: 13px; }\n.da-colors { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 11px; margin-top: 13px; }\n.da-color-control { display: flex; align-items: center; gap: 7px; min-height: 36px; padding: 5px 7px; }\n.da-color-control input[type=color] {\n  appearance: none; cursor: pointer; width: 23px; height: 23px; flex: none; padding: 0;\n  border: 1px solid var(--da-line); border-radius: 4px; overflow: hidden; background: var(--da-base);\n}\n.da-color-control input::-webkit-color-swatch-wrapper { padding: 0; }\n.da-color-control input::-webkit-color-swatch { border: 0; }\n.da-color-control input[type=text] {\n  border: 0; width: 100%; min-width: 0; color: inherit; background: transparent; font: 12px ui-monospace, Consolas, monospace;\n}\n.da-advanced { margin-top: 17px; border-top: 1px solid var(--da-line); }\n.da-advanced summary { cursor: pointer; padding: 10px 0 2px; font-size: 13px; font-weight: 650; }\n.da-advanced-controls { display: grid; gap: 10px; margin-top: 10px; }\n.da-advanced-controls .da-colors { margin-top: 0; }\n.da-preview { align-self: start; overflow: hidden; border-color: var(--da-preview-border); }\n.da-preview h3 { padding: 13px 14px; border-bottom: 1px solid var(--da-preview-border); }\n.da-preview-content { display: grid; gap: 13px; padding: 14px; font-size: 13px; line-height: 1.6; }\n.da-message { justify-self: end; border-radius: 8px; padding: 6px 9px; background: var(--da-preview-bubble); }\n.da-code {\n  background: var(--da-preview-code); color: var(--da-preview-code-ink);\n  border: 1px solid var(--da-preview-border); border-radius: 8px; min-width: 0; overflow: hidden;\n}\n.da-code-language { background: var(--da-preview-surface); padding: 4px 9px; font-size: 12px; }\n.da-code pre { margin: 0; padding: 9px; overflow: auto; }\n.da-code code { font: 12px/1.55 var(--da-preview-mono); }\n.da-code-help { color: var(--da-preview-link); }\n.da-code-help summary { cursor: pointer; width: fit-content; }\n.da-footer { border-top: 1px solid var(--da-line); margin-top: 19px; padding-top: 12px; }\n.da-restore { border-color: transparent; color: var(--da-muted); padding-inline: 0; background: transparent; }\n.da-delete { display: grid; gap: 8px; font-size: 13px; }\n\n@container (max-width: 470px) {\n  .da-workspace { grid-template-columns: minmax(0, 1fr); }\n  .da-header { margin-bottom: 17px; }\n  .da-thumbnail { height: 29px; }\n  .da-theme-title .da-full-title { display: none; }\n  .da-theme-title .da-short-title { display: inline; }\n  .da-theme-title { font-size: 12px; }\n  .da-footer-editing {\n    position: sticky; bottom: 0; z-index: 1; padding-bottom: 8px; background: var(--dsw-alias-bg-overlay, var(--da-surface));\n  }\n}\n\n@container (max-width: 330px) {\n  .da-themes { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n  .da-header h2 { font-size: 21px; }\n  .da-preview-content, .da-editor { padding: 10px; }\n}\n"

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


    const runtimeThemeId = 'dsh-sylvan-appearance:active'

    function createAppearance(ctx) {
      const nativeTheme = ctx.theme
      const form = ctx.configForms.get('dsh-sylvan-appearance')
      const nativeForm = ctx.configForms.get('ui-theme')
      const providerThemes = new Map()
      const listeners = new Set()
      const media = window.matchMedia('(prefers-color-scheme: dark)')
      let library = decodeLibrary('')
      let content
      let error = ''
      let busy = false
      let snapshot
      let nativeSnapshot = nativeTheme.getTheme()
      let seenNativeForm = nativeForm.getSnapshot()
      let registration
      let activeDefinition
      let closing = false
      let adjusting = false

      function find(id) {
        return [...providerThemes.values(), ...library.saved].find((item) => item.id === id)
      }

      function publish() {
        const native = nativeTheme.getTheme()
        const settings = form.getSnapshot()
        snapshot = {
          active: native.preference === runtimeThemeId ? activeDefinition?.id : native.preference,
          fontFamilies: native.fontFamilies,
          themes: [...stockThemes(media.matches ? 'dark' : 'light'), ...providerThemes.values(), ...library.saved],
          original: library.original,
          available: settings.status === 'ready' && settings.writable && !error.includes('已保存的主题'),
          loading: settings.status === 'loading',
          error,
          busy,
        }
        for (const listener of listeners) listener()
      }

      function canRestore(id) {
        return id === 'system' || nativeTheme.getTheme().themes.some((theme) => theme.id === id)
      }

      function restoreTarget() {
        if (canRestore(library.original) && library.original !== runtimeThemeId) return library.original
        return nativeForm.getSnapshot().value?.preference ?? 'system'
      }

      function applyChoice() {
        const definition = find(library.active)
        if (closing || adjusting || nativeForm.getSnapshot().status === 'loading') return
        adjusting = true
        try {
          if (definition && activeDefinition !== definition) {
            if (registration) registration()
            registration = nativeTheme.register({
              id: runtimeThemeId,
              colorScheme: definition.colorScheme,
              tokens: definition.tokens,
            })
            activeDefinition = definition
          }
          if (definition && nativeTheme.getTheme().preference !== runtimeThemeId) {
            nativeTheme.setTheme(runtimeThemeId)
          }
          if (!definition && registration) {
            if (nativeTheme.getTheme().preference === runtimeThemeId) nativeTheme.setTheme(restoreTarget())
            registration()
            registration = undefined
            activeDefinition = undefined
          }
        } finally {
          adjusting = false
          nativeSnapshot = nativeTheme.getTheme()
        }
      }

      function sync() {
        if (closing) return
        const next = form.getSnapshot().value?.library
        if (next !== content) {
          content = next
          try {
            library = decodeLibrary(content)
            error = ''
          } catch {
            error = '无法读取已保存的主题。请检查 DSH 配置中的外观设置。'
          }
        }
        if (!busy) applyChoice()
        publish()
      }

      async function update(change, nativeTarget) {
        const settings = form.getSnapshot()
        if (busy || !snapshot.available || settings.revision === undefined) return false
        busy = true
        error = ''
        publish()
        try {
          const next = change(library)
          if (stockIds.has(nativeTarget)) {
            const nativeSettings = nativeForm.getSnapshot()
            const acceptedNative = nativeSettings.writable && await nativeForm.set('preference', nativeTarget)
            if (!acceptedNative) throw new Error('DSH 未能保存原生主题，请重试。')
          }
          const accepted = await form.mutate([
            { op: 'set', path: ['library'], value: JSON.stringify(next) },
          ], settings.revision)
          if (!accepted) throw new Error('主题设置已变化，请重试。')
          if (!closing && nativeTarget && nativeTheme.getTheme().preference !== nativeTarget) applyNative(nativeTarget)
          return true
        } catch (cause) {
          error = cause instanceof Error ? cause.message : '保存失败，请重试。'
          return false
        } finally {
          busy = false
          sync()
        }
      }

      function onNativeChange(next) {
        const previous = nativeSnapshot
        nativeSnapshot = next
        if (closing || adjusting || !activeDefinition || !library.active) {
          publish()
          return
        }
        if (next.preference !== runtimeThemeId && previous.preference === runtimeThemeId && !busy) {
          // A new snapshot with the same native preference is a settings refresh.
          const accepted = nativeForm.getSnapshot()
          if (accepted !== seenNativeForm && next.preference === accepted.value?.preference
            && seenNativeForm.value?.preference === accepted.value?.preference) {
            queueMicrotask(sync)
          } else {
            void update((current) => ({ ...current, active: null }))
          }
        }
        publish()
      }

      function applyNative(id) {
        adjusting = true
        try { nativeTheme.setTheme(id) } finally { adjusting = false }
      }

      function rememberChoice(current) {
        const native = nativeTheme.getTheme().preference
        return current.original ?? (native === runtimeThemeId || !validNativeId(native)
          ? nativeForm.getSnapshot().value?.preference ?? 'system'
          : native)
      }

      const registry = Object.freeze({
        register(id, input) {
          if (!validId(id) || stockIds.has(id)
            || id.startsWith('custom:') || providerThemes.has(id)) {
            throw new Error('Invalid or duplicate DSH appearance theme ID: ' + id)
          }
          const theme = { id, ...normalizeTheme(input) }
          providerThemes.set(id, theme)
          sync()
          return () => {
            if (providerThemes.get(id) !== theme) return
            providerThemes.delete(id)
            sync()
          }
        },
      })

      publish()
      return {
        registry,
        getSnapshot: () => snapshot,
        subscribe(listener) {
          listeners.add(listener)
          return () => listeners.delete(listener)
        },
        start() {
          const stops = [form.subscribe(sync), ctx.on('theme/change', onNativeChange)]
          media.addEventListener('change', publish)
          stops.push(nativeForm.subscribe(() => {
            seenNativeForm = nativeForm.getSnapshot()
            queueMicrotask(sync)
          }))
          const releaseSylvan = registry.register('sylvan', sylvan)
          sync()
          return () => {
            closing = true
            for (const stop of stops) stop()
            media.removeEventListener('change', publish)
            if (registration) {
              if (nativeTheme.getTheme().preference === runtimeThemeId) applyNative(restoreTarget())
              registration()
            }
            releaseSylvan()
          }
        },
        activate(id) {
          if (stockIds.has(id)) {
            return update((current) => ({ ...current, active: null, original: rememberChoice(current) }),
              id)
          }
          if (!find(id)) return false
          return update((current) => ({ ...current, active: id, original: rememberChoice(current) }))
        },
        restore() {
          const id = restoreTarget()
          return update((current) => ({ ...current, active: null, original: null }), id)
        },
        save(draft, editingId) {
          const theme = normalizeTheme(draft)
          return update((current) => {
            if (editingId && !current.saved.some((item) => item.id === editingId)) {
              throw new Error('此主题已被删除，请另存为新主题。')
            }
            if (!editingId && current.saved.length >= maxThemes) throw new Error('自定义主题最多保存 32 个。')
            const id = editingId ?? 'custom:' + Array.from(crypto.getRandomValues(new Uint8Array(16)),
              (value) => value.toString(16).padStart(2, '0')).join('')
            const item = { id, ...theme }
            const saved = editingId ? current.saved.map((entry) => entry.id === id ? item : entry) : [...current.saved, item]
            return { ...current, original: rememberChoice(current), saved, active: id }
          })
        },
        remove(id) {
          return update((current) => ({
            ...current,
            active: current.active === id ? null : current.active,
            saved: current.saved.filter((item) => item.id !== id),
          }))
        },
      }
    }


    const { createElement: h, useRef, useState, useSyncExternalStore } = React

    function Button({ children, primary = false, className = '', ...props }) {
      return h('button', { type: 'button', className: 'da-button ' + (primary ? 'da-primary ' : '') + className, ...props }, children)
    }

    function ThemeCard({ theme, active, disabled, onClick }) {
      const colors = previewTokens(theme)
      return h('button', {
        type: 'button', className: 'da-theme', 'aria-pressed': active, disabled, onClick,
        'aria-label': theme.name,
        style: { '--da-card-background': colors['--dsw-alias-bg-base'],
          '--da-card-sidebar': colors['--dsw-specific-sidebar-fill'],
          '--da-card-accent': colors['--dsw-alias-brand-primary'],
          '--da-card-line': colors['--dsw-alias-label-secondary'] },
      },
      h('span', { className: 'da-thumbnail ' + (theme.id === 'system' ? 'da-system' : ''), 'aria-hidden': true },
        h('i'), h('i'), h('i'), h('i'), active && h('span', { className: 'da-current' }, '✓')),
      h('span', { className: 'da-theme-title' },
        h('span', { title: theme.name, className: theme.id === 'sylvan' ? 'da-full-title' : '' }, theme.name),
        theme.id === 'sylvan' && h('span', { className: 'da-short-title', 'aria-hidden': true }, '松雨')))
    }

    function ColorField({ label, value, onChange }) {
      const display = value ?? ''
      return h('div', { className: 'da-color' },
        h('span', { className: 'da-field-label', 'aria-hidden': true }, label),
        h('div', { className: 'da-color-control' },
          h('input', { type: 'color', 'aria-label': '选取' + label, value: isHex(display) ? display : '#000000',
            onChange: (event) => onChange(event.target.value) }),
          h('input', { type: 'text', 'aria-label': label, maxLength: 7,
            value: display.toUpperCase(), spellCheck: false, onChange: (event) => onChange(event.target.value) })))
    }

    function TextField({ label, value, onChange, placeholder, maxLength }) {
      return h('label', { className: 'da-text-field' },
        h('span', { className: 'da-field-label' }, label),
        h('input', { type: 'text', value, placeholder, maxLength, onChange: (event) => onChange(event.target.value) }))
    }

    function ThemePreview({ theme, fontFamilies }) {
      const tokens = previewTokens(theme)
      const color = (name) => tokens[name] ?? tokens['--shiki-foreground']
      const style = {
        color: color('--dsw-alias-label-primary'),
        background: color('--dsw-alias-bg-base'),
        fontFamily: tokens[fontTokens[0]] || fontFamilies?.text || 'system-ui, "Microsoft YaHei UI", sans-serif',
        '--da-preview-surface': color('--dsw-alias-bg-layer-2'),
        '--da-preview-bubble': color('--dsw-specific-bubble'),
        '--da-preview-border': color('--dsw-alias-border-l1'),
        '--da-preview-link': color('--dsw-alias-link'),
        '--da-preview-code': color('--shiki-background'),
        '--da-preview-code-ink': color('--shiki-foreground'),
        '--da-preview-mono': tokens[fontTokens[1]] || fontFamilies?.code || 'ui-monospace, Consolas, monospace',
      }
      const token = (kind, content) => h('span', { style: { color: color('--shiki-token-' + kind) } }, content)
      return h('section', { className: 'da-preview', style, 'aria-label': '实时预览' },
        h('h3', null, '实时预览'),
        h('div', { className: 'da-preview-content' },
          h('div', { className: 'da-message' }, '用 C++ 输出前五项平方数'),
          h('p', null, '遍历 1 到 5，逐行输出 i × i。'),
          h('div', { className: 'da-code' },
            h('div', { className: 'da-code-language' }, 'C++'),
            h('pre', null, h('code', null,
              token('keyword', 'for'), token('punctuation', ' ('), token('keyword', 'int'), ' ', token('parameter', 'i'), ' = ',
              token('constant', '1'), '; i <= ', token('constant', '5'), token('punctuation', '; ++i) {\n'),
              '    std::', token('function', 'cout'), ' << i * i << ', token('string', "'"),
              token('string-expression', '\\n'), token('string', "'"), ';\n',
              token('punctuation', '}'), '\n', token('comment', '// 1, 4, 9, 16, 25')))),
          h('details', { className: 'da-code-help' },
            h('summary', null, '查看代码说明'),
            h('p', null, '每次循环计算当前整数的平方，再输出一个换行。'),
            h('span', { style: { color: color('--shiki-token-link') } }, 'std::cout'))))
    }

    function downloadTheme(theme) {
      const data = new Blob([JSON.stringify({ format, ...normalizeTheme(theme) }, null, 2) + '\n'],
        { type: 'application/json' })
      const link = document.createElement('a')
      link.href = URL.createObjectURL(data)
      link.download = theme.name.replace(/[<>:"/\\|?*]/g, '_') + '.dsh-theme.json'
      document.body.append(link)
      link.click()
      link.remove()
      setTimeout(() => URL.revokeObjectURL(link.href), 1000)
    }

    function AppearanceSettings({ appearance }) {
      const snapshot = useSyncExternalStore(appearance.subscribe, appearance.getSnapshot)
      const [editor, setEditor] = useState(null)
      const [message, setMessage] = useState('')
      const [deleteId, setDeleteId] = useState(null)
      const fileInput = useRef(null)
      const selected = snapshot.themes.find((item) => item.id === snapshot.active)
      const fallback = snapshot.themes[0]
      const source = selected ?? fallback
      const locked = snapshot.busy || !snapshot.available
      const draft = editor?.draft

      function begin(theme, editing = false) {
        const custom = editing && theme.id.startsWith('custom:')
        setDeleteId(null)
        setMessage('')
        setEditor({
          source: custom ? '' : theme.name,
          editingId: custom ? theme.id : undefined,
          invalidColors: {},
          draft: { name: custom ? theme.name : theme.name.slice(0, 53) + ' · 自定义',
            colorScheme: theme.colorScheme, tokens: { ...theme.tokens } },
        })
      }

      async function importFile(event) {
        const file = event.target.files?.[0]
        event.target.value = ''
        if (!file) return
        setMessage('')
        try {
          if (file.size > maxFileBytes) throw new Error('主题文件须小于 16 KiB。')
          const imported = importTheme(await file.text())
          setDeleteId(null)
          setEditor({ source: '', editingId: undefined, draft: imported, invalidColors: {} })
        } catch (error) {
          setMessage(error.message || '无法读取主题文件。')
        }
      }

      function setToken(key, value) {
        setEditor((previous) => {
          const invalidColors = { ...previous.invalidColors }
          if (!fontTokens.includes(key) && !isHex(value)) {
            invalidColors[key] = value
            return { ...previous, invalidColors }
          }
          delete invalidColors[key]
          return { ...previous, invalidColors, draft: setThemeToken(previous.draft, key, value) }
        })
      }

      function field([key, label]) {
        const values = previewTokens(draft)
        const value = editor.invalidColors[key] ?? values[key] ?? values['--shiki-foreground']
        return h(ColorField, { key, label, value, onChange: (next) => setToken(key, next) })
      }

      async function save(event) {
        event.preventDefault()
        setMessage('')
        if (Object.keys(editor.invalidColors).length) {
          setMessage('颜色请使用六位十六进制值，例如 #4FA66B。')
          return
        }
        try {
          if (await appearance.save(draft, editor.editingId)) setEditor(null)
        } catch (error) {
          setMessage(error.message)
        }
      }

      async function remove() {
        if (await appearance.remove(deleteId)) {
          if (editor?.editingId === deleteId) setEditor(null)
          setDeleteId(null)
        }
      }

      function clearEditor() {
        setMessage('')
        setEditor(null)
        setDeleteId(null)
      }

      return h('div', { className: 'da-settings', 'aria-busy': snapshot.loading || snapshot.busy },
        h('header', { className: 'da-header' },
          h('h2', null, '外观'),
          h('div', { className: 'da-actions' },
            h('input', { ref: fileInput, type: 'file', accept: '.json,application/json', hidden: true, onChange: importFile }),
            h(Button, { disabled: locked, onClick: () => fileInput.current.click() }, '导入主题'),
            h(Button, { disabled: !selected, onClick: () => downloadTheme(selected) }, '导出当前主题'))),
        (message || snapshot.error) && h('p', { className: 'da-notice', role: 'alert' }, message || snapshot.error),
        snapshot.loading && h('p', { className: 'da-notice', role: 'status' }, '正在读取外观设置…'),
        !snapshot.loading && !snapshot.available && !snapshot.error
          && h('p', { className: 'da-notice', role: 'status' }, '当前 DSH 配置无法保存主题。'),
        h('section', { 'aria-label': '主题' },
          h('h3', null, '主题'),
          h('div', { className: 'da-themes' },
            snapshot.themes.map((theme) => h(ThemeCard, { key: theme.id, theme, disabled: locked,
              active: theme.id === snapshot.active, onClick: () => { void appearance.activate(theme.id) } })))),
        h('div', { className: 'da-edit-heading' },
          h('h3', null, draft ? '编辑主题' : '自定义主题'),
          draft && editor.source && h('span', null, '从 ' + editor.source + ' 复制')),
        h('form', { onSubmit: save },
          h('div', { className: 'da-workspace' },
            draft ? h('fieldset', { className: 'da-editor', disabled: locked },
              h(TextField, { label: '主题名称', value: draft.name, maxLength: 60,
                onChange: (name) => setEditor((previous) => ({ ...previous, draft: { ...previous.draft, name } })) }),
              h('div', { className: 'da-colors' }, basicFields.map(field)),
              h('details', { className: 'da-advanced' },
                h('summary', null, '高级设置'),
                h('div', { className: 'da-advanced-controls' },
                  h(TextField, { label: '界面字体', value: draft.tokens[fontTokens[0]] ?? '',
                    placeholder: '沿用 DSH 设置', maxLength: 240, onChange: (value) => setToken(fontTokens[0], value) }),
                  h(TextField, { label: '代码字体', value: draft.tokens[fontTokens[1]] ?? '',
                    placeholder: '沿用 DSH 设置', maxLength: 240, onChange: (value) => setToken(fontTokens[1], value) }),
                  h('h4', null, '代码高亮'),
                  h('div', { className: 'da-colors' }, codeFields.map(field))))) :
              h('div', { className: 'da-editor da-editor-start' },
                h('strong', null, source.name),
                h('div', { className: 'da-actions' },
                  h(Button, { primary: true, disabled: locked, onClick: () => begin(source, true) },
                    source.id.startsWith('custom:') ? '编辑主题' : '复制并编辑'),
                  source.id.startsWith('custom:') && h(Button, { disabled: locked, onClick: () => begin(source) }, '复制主题'),
                  source.id.startsWith('custom:') && h(Button, { disabled: locked, onClick: () => setDeleteId(source.id) }, '删除'),
                ),
                deleteId === source.id && h('div', { className: 'da-delete' },
                  h('span', null, '删除「' + source.name + '」？'),
                  h('div', { className: 'da-actions' },
                    h(Button, { disabled: locked, onClick: () => setDeleteId(null) }, '取消'),
                    h(Button, { disabled: locked, onClick: remove }, '确认删除')))),
            h(ThemePreview, { theme: draft ?? source, fontFamilies: snapshot.fontFamilies })),
          h('div', { className: 'da-footer' + (draft ? ' da-footer-editing' : '') },
            h(Button, { className: 'da-restore', disabled: locked || !snapshot.original,
              onClick: () => { void appearance.restore() } }, '恢复原主题'),
            draft && h('div', { className: 'da-actions' },
              h(Button, { onClick: clearEditor, disabled: snapshot.busy }, '取消'),
              h(Button, { type: 'submit', primary: true, disabled: locked }, '保存并应用')))))
    }

    function apply(ctx) {
      const appearance = createAppearance(ctx)
      ctx.effect(appearance.start, 'Appearance: theme registry and profile preferences')
      ctx.provide('sylvanAppearanceThemes', appearance.registry)
      ctx.effect(() => {
        const style = document.createElement('style')
        style.textContent = settingsCSS
        document.head.append(style)
        return () => style.remove()
      }, 'Appearance: settings styles')
      ctx.slots.inject('settings.section', () => ctx.slots.register({
        name: 'settings.section', id: 'dsh-sylvan-appearance', order: 2, label: '外观',
      }, () => h(AppearanceSettings, { appearance })))
    }


    return { name: 'dsh-sylvan-appearance', inject: ['theme', 'slots', 'configForms'], apply }
  },
})

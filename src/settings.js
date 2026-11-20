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

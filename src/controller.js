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

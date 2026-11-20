import z from '@deepseek-ai/schemastery'

export const name = 'dsh-sylvan-appearance'
export const Config = z.object({
  library: z.string().default('').volatile(),
})

export function apply(ctx) {
  ctx.inject(['settings'], (child) => {
    child.effect(() => child.settings.configure({ auto: false }, ctx.fiber))
  })
}

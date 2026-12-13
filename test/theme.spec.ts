import fs from 'node:fs'

import type { AddonContext, AddonTheme } from '@rastrokit/sdk'
import { describe, expect, it, vi } from 'vitest'

import HotTogetherAddon from '../dist/index.js'

describe('Hot Together packaged theme', () => {
  it('registers the built theme with the complete original stylesheet', () => {
    const register = vi.fn<(theme: AddonTheme) => void>()
    const context = {
      contributions: { themes: { register } },
    } as unknown as AddonContext
    const originalCss = fs.readFileSync(
      new URL('../hot-together.css', import.meta.url),
      'utf8',
    )

    new HotTogetherAddon().activate(context)

    expect(register).toHaveBeenCalledExactlyOnceWith({
      id: 'hot-together',
      name: 'Hot Together',
      description: 'Vice City-inspired light and dark palettes.',
      css: originalCss,
    })
  })
})

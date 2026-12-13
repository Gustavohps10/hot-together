import type { AddonContext, IAddon } from '@rastrokit/sdk'

import css from '../hot-together.css'

export default class HotTogetherAddon implements IAddon {
  activate(context: AddonContext): void {
    context.contributions.themes.register({
      id: 'hot-together',
      name: 'Hot Together',
      description: 'Vice City-inspired light and dark palettes.',
      css,
    })
  }

  deactivate(): void {}
}

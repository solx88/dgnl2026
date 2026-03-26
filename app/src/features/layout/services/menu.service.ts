import { api } from '@/shared/lib/api'
import type { MenuGroup } from '../types'

export const menuService = {
  async getMenu(): Promise<MenuGroup[]> {
    return api.get<MenuGroup[]>('/api/menus')
  },
}

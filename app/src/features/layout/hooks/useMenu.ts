import { useEffect, useState } from 'react'
import type { MenuGroup } from '../types'
import { menuService } from '../services/menu.service'

interface UseMenuResult {
  menuGroups: MenuGroup[]
  loading: boolean
  error: string | null
}

export function useMenu(): UseMenuResult {
  const [menuGroups, setMenuGroups] = useState<MenuGroup[]>([])
  const [loading, setLoading]       = useState(true)
  const [error, setError]           = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    menuService.getMenu()
      .then((groups) => { if (!cancelled) setMenuGroups(groups) })
      .catch((err)   => { if (!cancelled) setError(err?.message ?? 'Lỗi tải menu') })
      .finally(()    => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [])

  return { menuGroups, loading, error }
}

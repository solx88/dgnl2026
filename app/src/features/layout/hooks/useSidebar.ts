import { useState, useCallback } from 'react'

export function useSidebar(defaultCollapsed = false) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed)

  const toggle = useCallback(() => setCollapsed((prev) => !prev), [])
  const open = useCallback(() => setCollapsed(false), [])
  const close = useCallback(() => setCollapsed(true), [])

  return { collapsed, toggle, open, close }
}

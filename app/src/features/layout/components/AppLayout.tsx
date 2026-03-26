import type { ReactNode } from 'react'
import { Menu } from 'lucide-react'
import type { Session } from '@/features/auth'
import { Button } from '@/components/ui/button'
import { cn } from '@/shared/lib/utils'
import { useSidebar } from '../hooks/useSidebar'
import { Sidebar } from './Sidebar'

interface AppLayoutProps {
  session: Session
  title?: string
  children: ReactNode
}

export function AppLayout({ session, title, children }: AppLayoutProps) {
  const sidebar = useSidebar()

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar session={session} collapsed={sidebar.collapsed} />

      {/* Main area shifts with sidebar */}
      <div className={cn(
        'flex flex-col flex-1 min-w-0',
        'transition-[margin-left] duration-250 ease-in-out',
        sidebar.collapsed ? 'ml-16' : 'ml-64'
      )}>

        {/* Header */}
        <header className="sticky top-0 z-40 flex items-center gap-3 h-14 px-4 border-b border-border bg-background/80 backdrop-blur-sm shrink-0">
          <Button
            variant="ghost"
            size="icon"
            onClick={sidebar.toggle}
            className="h-8 w-8 text-muted-foreground hover:text-foreground"
            aria-label={sidebar.collapsed ? 'Mở sidebar' : 'Đóng sidebar'}
          >
            <Menu className="w-4 h-4" />
          </Button>

          {title && (
            <h1 className="text-base font-semibold text-foreground tracking-tight">
              {title}
            </h1>
          )}
        </header>

        {/* Page content */}
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  )
}

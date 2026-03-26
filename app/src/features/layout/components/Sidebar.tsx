import { useMemo } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { LogOut, Moon, Settings, Sun } from 'lucide-react'
import type { Session } from '@/features/auth'
import { authService } from '@/features/auth'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/shared/lib/utils'
import { useTheme } from '@/shared/hooks/useTheme'
import { DefaultIcon, ICON_MAP } from '../config/menu.config'
import { useMenu } from '../hooks/useMenu'

interface SidebarProps {
  session: Session
  collapsed: boolean
}

export function Sidebar({ session, collapsed }: SidebarProps) {
  const { fullName, roleCode, username } = session.user
  const { menuGroups, loading } = useMenu()
  const navigate = useNavigate()
  const { isDark, toggle: toggleTheme } = useTheme()

  const initials = useMemo(() => {
    if (!fullName) return username?.slice(0, 2).toUpperCase() ?? '?'
    return fullName.split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2)
  }, [fullName, username])

  function handleSignOut() {
    authService.signOut()
    window.location.reload()
  }

  return (
    <aside className={cn(
      'fixed top-0 left-0 h-screen flex flex-col z-50',
      'bg-sidebar border-r border-sidebar-border',
      'transition-[width] duration-250 ease-in-out overflow-hidden',
      collapsed ? 'w-16' : 'w-64'
    )}>

      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-sidebar-border min-h-[72px] shrink-0">
        <Avatar className="shrink-0">
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>

        {/* User info — ẩn khi collapsed */}
        <div className={cn(
          'flex flex-col overflow-hidden transition-opacity duration-200 flex-1 min-w-0',
          collapsed ? 'opacity-0 w-0' : 'opacity-100'
        )}>
          <span className="text-sm font-semibold text-sidebar-foreground truncate">
            {fullName ?? username}
          </span>
          <Badge variant="default" className="mt-1 w-fit capitalize">
            {roleCode ?? 'user'}
          </Badge>
        </div>

        {/* Theme toggle — luôn hiện, align right */}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          title={isDark ? 'Chuyển sang Light mode' : 'Chuyển sang Dark mode'}
          className="shrink-0 ml-auto h-7 w-7 text-muted-foreground hover:text-foreground hover:bg-accent"
        >
          {isDark
            ? <Sun  className="w-3.5 h-3.5" />
            : <Moon className="w-3.5 h-3.5" />
          }
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden py-3">
        {loading ? (
          <div className={cn('px-5 space-y-2', collapsed && 'px-3')}>
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-8 rounded-md bg-accent/40 animate-pulse" />
            ))}
          </div>
        ) : (
          menuGroups.map((group) => (
            <div key={group.code} className="mb-2">
              <p className={cn(
                'text-[11px] font-semibold text-muted-foreground uppercase tracking-widest px-5 py-2',
                collapsed && 'opacity-0'
              )}>
                {group.label}
              </p>

              {group.items.map((item) => {
                const Icon = item.icon_name ? (ICON_MAP[item.icon_name] ?? DefaultIcon) : DefaultIcon
                return (
                  <NavLink
                    key={item.code}
                    to={item.path}
                    title={collapsed ? item.label : undefined}
                    className={({ isActive }) => cn(
                      'flex items-center gap-3 w-full px-5 py-2.5 text-sm font-medium',
                      'transition-colors duration-150 whitespace-nowrap',
                      isActive
                        ? 'bg-primary/15 text-primary'
                        : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                    )}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className={cn('transition-opacity duration-200', collapsed && 'opacity-0 w-0')}>
                      {item.label}
                    </span>
                  </NavLink>
                )
              })}
            </div>
          ))
        )}
      </nav>

      {/* Footer */}
      <div className="shrink-0 border-t border-sidebar-border p-3 space-y-1">
        {/* Settings */}
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-muted-foreground hover:text-foreground cursor-pointer"
          title={collapsed ? 'Cài đặt' : undefined}
          onClick={() => navigate('/settings')}
        >
          <Settings className="w-4 h-4 shrink-0" />
          <span className={cn('transition-opacity duration-200', collapsed && 'opacity-0 w-0')}>
            Cài đặt
          </span>
        </Button>

        {/* Logout */}
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-destructive hover:text-destructive hover:bg-destructive/10 cursor-pointer"
          title={collapsed ? 'Đăng xuất' : undefined}
          onClick={handleSignOut}
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span className={cn('transition-opacity duration-200', collapsed && 'opacity-0 w-0')}>
            Đăng xuất
          </span>
        </Button>
      </div>
    </aside>
  )
}

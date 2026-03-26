import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { LoginPage, useAuth } from '@/features/auth'
import { SettingsPage } from '@/features/settings/components/SettingsPage'
import { AppLayout } from '@/features/layout'
import type { Session } from '@/features/auth'

function Dashboard({ session }: { session: Session }) {
  return (
    <p className="text-muted-foreground">
      Xin chào, {session.user.fullName ?? session.user.username}!
    </p>
  )
}

function AuthenticatedApp({ session }: { session: Session }) {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route
        path="/dashboard"
        element={
          <AppLayout session={session} title="Dashboard">
            <Dashboard session={session} />
          </AppLayout>
        }
      />
      <Route
        path="/settings"
        element={
          <AppLayout session={session} title="Cài đặt">
            <SettingsPage session={session} />
          </AppLayout>
        }
      />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export function App() {
  const { session, loading, setSession } = useAuth()

  if (loading) return null

  return (
    <BrowserRouter>
      {!session
        ? <LoginPage onSuccess={setSession} />
        : <AuthenticatedApp session={session} />
      }
    </BrowserRouter>
  )
}

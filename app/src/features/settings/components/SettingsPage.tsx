import { useEffect, useRef, useState } from 'react'
import { Eye, EyeOff, KeyRound } from 'lucide-react'
import type { Session } from '@/features/auth'
import { authService } from '@/features/auth'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useChangePassword } from '../hooks/useChangePassword'

interface SettingsPageProps {
  session: Session
}

const COUNTDOWN = 5

export function SettingsPage({ session }: SettingsPageProps) {
  const { fullName, username, roleName } = session.user
  const [dialogOpen, setDialogOpen] = useState(false)
  const [show, setShow] = useState({ current: false, new: false, confirm: false })
  const [countdown, setCountdown] = useState<number | null>(null)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const { form, setField, submit, loading, error, success, reset } = useChangePassword()

  /* Countdown after success */
  useEffect(() => {
    if (!success) return
    setCountdown(COUNTDOWN)
    timerRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev === null || prev <= 1) {
          clearInterval(timerRef.current!)
          authService.signOut()
          window.location.replace('/')
          return null
        }
        return prev - 1
      })
    }, 1000)
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [success])

  function handleClose() {
    if (success) return          // đang countdown, không cho đóng
    setDialogOpen(false)
    reset()
    setShow({ current: false, new: false, confirm: false })
  }

  const toggle = (f: keyof typeof show) => setShow((p) => ({ ...p, [f]: !p[f] }))

  return (
    <div className="max-w-md space-y-4">

      {/* Thông tin cá nhân */}
      <div className="rounded-xl border border-border bg-card p-6 space-y-4">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">
          Thông tin cá nhân
        </h2>

        <div className="space-y-3">
          <InfoRow label="Họ tên"    value={fullName ?? '—'} />
          <InfoRow label="Tài khoản" value={username} />
          <InfoRow label="Role"      value={roleName ?? '—'} />
        </div>

        <div className="pt-2 border-t border-border">
          <Button
            onClick={() => setDialogOpen(true)}
            size="sm"
            className="gap-2 bg-gradient-to-r from-primary to-primary/70 text-primary-foreground shadow-md shadow-primary/25 hover:shadow-primary/40 hover:brightness-110 transition-all duration-200"
          >
            <KeyRound className="w-3.5 h-3.5" />
            Đổi mật khẩu
          </Button>
        </div>
      </div>

      {/* Dialog đổi mật khẩu */}
      <Dialog
        open={dialogOpen}
        onClose={handleClose}
        title="Đổi mật khẩu"
      >
        {success ? (
          /* Success state */
          <div className="space-y-4 text-center py-2">
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-primary/15 flex items-center justify-center">
                <span className="text-2xl">✓</span>
              </div>
              <p className="text-sm font-medium text-foreground">Đổi mật khẩu thành công!</p>
              <p className="text-sm text-muted-foreground">
                Tự động đăng xuất sau{' '}
                <span className="font-semibold text-primary">{countdown}s</span>
              </p>
            </div>
          </div>
        ) : (
          /* Form state */
          <div className="space-y-4">
            <PasswordField
              id="current"
              label="Mật khẩu hiện tại"
              value={form.currentPassword}
              show={show.current}
              onChange={(v) => setField('currentPassword', v)}
              onToggle={() => toggle('current')}
            />
            <PasswordField
              id="new"
              label="Mật khẩu mới"
              value={form.newPassword}
              show={show.new}
              placeholder="Ít nhất 6 ký tự"
              onChange={(v) => setField('newPassword', v)}
              onToggle={() => toggle('new')}
            />
            <PasswordField
              id="confirm"
              label="Xác nhận mật khẩu mới"
              value={form.confirmPassword}
              show={show.confirm}
              onChange={(v) => setField('confirmPassword', v)}
              onToggle={() => toggle('confirm')}
            />

            {error && <p className="text-sm text-destructive">{error}</p>}

            <div className="flex gap-3 pt-1">
              <Button variant="outline" className="flex-1" onClick={handleClose} disabled={loading}>
                Hủy
              </Button>
              <Button
                className="flex-1"
                onClick={submit}
                disabled={loading || !form.currentPassword || !form.newPassword || !form.confirmPassword}
              >
                {loading ? 'Đang xử lý...' : 'Xác nhận'}
              </Button>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  )
}

/* ── helpers ── */

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="w-24 text-sm text-muted-foreground shrink-0">{label}</span>
      <span className="text-sm text-foreground font-medium">{value}</span>
    </div>
  )
}

function PasswordField({
  id, label, value, show, placeholder, onChange, onToggle,
}: {
  id: string
  label: string
  value: string
  show: boolean
  placeholder?: string
  onChange: (v: string) => void
  onToggle: () => void
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <Input
          id={id}
          type={show ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="pr-10"
        />
        <button
          type="button"
          onClick={onToggle}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
        >
          {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
    </div>
  )
}

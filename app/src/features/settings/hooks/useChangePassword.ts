import { useState } from 'react'
import { settingsService } from '../services/settings.service'

interface FormState {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

export function useChangePassword() {
  const [form, setForm] = useState<FormState>({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  function setField(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
    setError(null)
    setSuccess(false)
  }

  async function submit() {
    if (form.newPassword !== form.confirmPassword) {
      setError('Mật khẩu xác nhận không khớp')
      return
    }
    if (form.newPassword.length < 6) {
      setError('Mật khẩu mới phải có ít nhất 6 ký tự')
      return
    }
    try {
      setLoading(true)
      setError(null)
      await settingsService.changePassword(form.currentPassword, form.newPassword)
      setSuccess(true)
      setForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Có lỗi xảy ra')
    } finally {
      setLoading(false)
    }
  }

  function reset() {
    setForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
    setError(null)
    setSuccess(false)
  }

  return { form, setField, submit, loading, error, success, reset }
}

import { api } from '@/shared/lib/api'

export const settingsService = {
  async changePassword(currentPassword: string, newPassword: string): Promise<void> {
    await api.put('/api/auth/change-password', {
      current_password: currentPassword,
      new_password: newPassword,
    })
  },
}

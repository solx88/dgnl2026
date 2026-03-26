import { useState } from 'react'
import type { Session } from '../types'
import { authService } from '../services/auth.service'

export function useLoginForm(onSuccess: (session: Session) => void) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const session = isSignUp
        ? await authService.signUp({ username, password })
        : await authService.signIn({ username, password })
      onSuccess(session)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  const toggleMode = () => {
    setIsSignUp(!isSignUp)
    setError(null)
  }

  return {
    username, setUsername,
    password, setPassword,
    isSignUp,
    loading,
    error,
    handleSubmit,
    toggleMode,
  }
}

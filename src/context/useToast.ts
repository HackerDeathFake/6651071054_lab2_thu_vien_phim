import { useContext } from 'react'
import { ToastContext } from './toastContext'
import type { ToastContextValue } from './toastContext'

export function useToast(): ToastContextValue {
  const value = useContext(ToastContext)
  if (!value) throw new Error('useToast phải được dùng bên trong <ToastProvider>')
  return value
}

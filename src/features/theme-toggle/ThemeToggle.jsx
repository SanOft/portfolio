/** @format */

import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../shared/lib/hooks'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      aria-label='Toggle theme'
      title='Toggle theme'
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className='inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-700/60 bg-zinc-900/70 text-zinc-100 shadow-sm backdrop-blur transition hover:bg-zinc-900'
    >
      {isDark ? <Sun className='h-5 w-5' /> : <Moon className='h-5 w-5' />}
    </button>
  )
}

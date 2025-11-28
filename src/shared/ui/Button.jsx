/** @format */

import { ACCENT } from '../config/constants'

export function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  disabled,
  className = '',
  ...props
}) {
  const baseClass =
    'inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition hover:opacity-90 disabled:opacity-60'

  const variantClass =
    variant === 'primary'
      ? 'text-black'
      : 'border border-zinc-700 text-zinc-200 hover:bg-zinc-800'

  const style = variant === 'primary' ? { backgroundColor: ACCENT } : undefined

  const classes = `${baseClass} ${variantClass} ${className}`

  if (href) {
    return (
      <a href={href} className={classes} style={style} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={classes}
      style={style}
      {...props}
    >
      {children}
    </button>
  )
}

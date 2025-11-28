/** @format */

import { useId } from 'react'

export function Input({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  required = false,
  error,
  className = '',
  ...props
}) {
  const generatedId = useId()
  const id = props.id || generatedId

  return (
    <div className='space-y-2'>
      {label && (
        <label
          htmlFor={id}
          className='block text-sm font-medium text-zinc-300'
        >
          {label}
          {required && <span className='ml-1 text-red-400'>*</span>}
        </label>
      )}
      <input
        id={id}
        value={value}
        onChange={onChange}
        type={type}
        placeholder={placeholder}
        required={required}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`rounded-xl border ${
          error ? 'border-red-500' : 'border-zinc-800'
        } bg-zinc-900/70 px-3 py-3 text-sm text-zinc-200 placeholder-zinc-500 focus:outline-none focus:ring-2 ${
          error ? 'focus:ring-red-400' : 'focus:ring-[#00BD95]'
        } w-full ${className}`}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className='text-sm text-red-400'>
          {error}
        </p>
      )}
    </div>
  )
}

export function Textarea({
  label,
  value,
  onChange,
  placeholder,
  required = false,
  error,
  className = '',
  ...props
}) {
  const generatedId = useId()
  const id = props.id || generatedId

  return (
    <div className='space-y-2'>
      {label && (
        <label
          htmlFor={id}
          className='block text-sm font-medium text-zinc-300'
        >
          {label}
          {required && <span className='ml-1 text-red-400'>*</span>}
        </label>
      )}
      <textarea
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`min-h-[140px] rounded-xl border ${
          error ? 'border-red-500' : 'border-zinc-800'
        } bg-zinc-900/70 px-3 py-3 text-sm text-zinc-200 placeholder-zinc-500 focus:outline-none focus:ring-2 ${
          error ? 'focus:ring-red-400' : 'focus:ring-[#00BD95]'
        } w-full ${className}`}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className='text-sm text-red-400'>
          {error}
        </p>
      )}
    </div>
  )
}

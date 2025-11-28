/** @format */

import { useState, useCallback } from 'react'
import emailjs from '@emailjs/browser'
import { Input, Textarea, Button } from '../../shared/ui'

// EmailJS Configuration from environment variables
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

export function ContactForm() {
  const [state, setState] = useState({ name: '', email: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  // Memoized input handlers to prevent Input/Textarea re-renders
  const handleNameChange = useCallback((e) => {
    setState((s) => ({ ...s, name: e.target.value }))
  }, [])

  const handleEmailChange = useCallback((e) => {
    setState((s) => ({ ...s, email: e.target.value }))
  }, [])

  const handleMessageChange = useCallback((e) => {
    setState((s) => ({ ...s, message: e.target.value }))
  }, [])

  const onSubmit = useCallback(
    async (e) => {
      e.preventDefault()
      if (!state.name || !state.email || !state.message) {
        setError('Please fill all fields.')
        return
      }

      setSubmitting(true)
      setError('')

      try {
        // Send email using EmailJS
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            from_name: state.name,
            from_email: state.email,
            message: state.message,
            to_email: 'sanjar.juraev0409@gmail.com',
          },
          EMAILJS_PUBLIC_KEY
        )

        setSent(true)
        setState({ name: '', email: '', message: '' })
      } catch (err) {
        console.error('EmailJS Error:', err)
        setError(
          'Failed to send message. Please try again or email me directly.'
        )
      } finally {
        setSubmitting(false)
      }
    },
    [state]
  )

  return (
    <form onSubmit={onSubmit} className='mt-4 grid gap-4'>
      <div className='grid gap-3 sm:grid-cols-2'>
        <Input
          label='Name'
          value={state.name}
          onChange={handleNameChange}
          placeholder='Enter your name'
          required
          aria-label='Name of the sender'
        />
        <Input
          label='Email'
          value={state.email}
          onChange={handleEmailChange}
          placeholder='your@email.com'
          type='email'
          required
          aria-label='Email of the sender'
        />
      </div>
      <Textarea
        label='Message'
        value={state.message}
        onChange={handleMessageChange}
        placeholder='Tell me about your project'
        required
        aria-label='Message of the sender'
      />
      <div className='flex items-center justify-between'>
        <div className='text-xs text-zinc-500'>
          Your message goes directly to my inbox.
        </div>
        <Button
          disabled={
            submitting ||
            state.name === '' ||
            state.email === '' ||
            state.message === ''
          }
          aria-label='Send message'
          title='Send message'
        >
          {submitting ? 'Sending…' : 'Send'}
        </Button>
      </div>
      {sent && (
        <div className='text-sm text-emerald-400'>
          Thanks! I'll get back to you shortly.
        </div>
      )}
      {error && <div className='text-sm text-red-400'>{error}</div>}
    </form>
  )
}

/** @format */

import { ACCENT } from '../config/constants'

export function Badge({ children }) {
  return (
    <span
      className='rounded-full px-2.5 py-1 text-xs'
      style={{
        border: `1px solid ${ACCENT}40`,
        backgroundColor: `${ACCENT}1A`,
        color: ACCENT,
      }}
    >
      {children}
    </span>
  )
}

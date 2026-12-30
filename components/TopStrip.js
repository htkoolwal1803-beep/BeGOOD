'use client'

import { useEffect, useState } from 'react'

const MESSAGES = [
  'Healthy is the minimum. We made sure of it.',
  'Free delivery on your first order of 2 bars or more · Made with natural ingredients'
]

// Rotates the announcement strip every few seconds. Pauses on hover and focus.
export default function TopStrip() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const timer = setInterval(() => setIndex((i) => (i + 1) % MESSAGES.length), 4500)
    return () => clearInterval(timer)
  }, [paused])

  return (
    <div
      className="flex min-h-[46px] items-center justify-center bg-[#E2C27E] px-4 py-2 text-center text-[11px] sm:min-h-[34px] font-bold uppercase tracking-[0.16em] text-[#1A110C] sm:text-xs"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <p key={index} className="animate-[stripIn_0.5s_ease-out] motion-reduce:animate-none">
        {MESSAGES[index]}
      </p>
    </div>
  )
}

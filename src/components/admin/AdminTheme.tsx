'use client'
import { Inter, Space_Grotesk } from 'next/font/google'

const body = Inter({ subsets: ['latin'], display: 'swap' })
const display = Space_Grotesk({ subsets: ['latin'], display: 'swap' })

/** Admin-wide provider: self-hosted Inter (body) + Space Grotesk (headings, big numbers). Colours live in custom.scss. */
export default function AdminTheme({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style>{`:root{--font-body:${body.style.fontFamily};--shrim-display:${display.style.fontFamily}}`}</style>
      {children}
    </>
  )
}

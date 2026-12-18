'use client'
import { useState } from 'react'
import Icon from './dashboard/Icon'

const TEXT: Record<string, string> = {
  sent: 'Sent. Check Telegram.', 'nothing-to-report': 'Nothing to report today (no follow-ups, no new leads yesterday).',
  'not-configured': 'Telegram is not set up yet. See TELEGRAM_SETUP.md.', failed: 'Telegram did not accept it. Check the token and chat ID.',
}

export default function SendDigestButton() {
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const send = async () => {
    setBusy(true); setMsg('')
    try {
      const r = await fetch('/api/leads/digest', { method: 'POST', credentials: 'include' })
      const j = await r.json()
      setMsg(TEXT[j.result] ?? j.error ?? 'Done')
    } catch { setMsg('Could not reach the server.') }
    setBusy(false)
  }
  return (
    <>
      <button type="button" className="shrim-btn shrim-btn-ghost" disabled={busy} aria-busy={busy} onClick={send}>
        <Icon name="send" /><span className="shrim-lbl-long">{busy ? 'Sending…' : 'Send digest to Telegram'}</span><span className="shrim-lbl-short">{busy ? 'Sending…' : 'Send digest'}</span>
      </button>
      <p role="status" className="shrim-digest-msg" hidden={!msg}>{msg}</p>
    </>
  )
}

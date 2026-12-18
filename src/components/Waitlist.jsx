import { useState } from 'react'
import { content } from '../content.js'

const KEY = 'ansim-waitlist'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readList() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? []
  } catch {
    return []
  }
}

export default function Waitlist() {
  const t = content.waitlist
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle | error | done
  const [count, setCount] = useState(() => readList().length)

  function handleSubmit(e) {
    e.preventDefault()
    const value = email.trim()
    if (!EMAIL_RE.test(value)) {
      setStatus('error')
      return
    }
    const list = readList()
    if (!list.includes(value)) {
      list.push(value)
      localStorage.setItem(KEY, JSON.stringify(list))
    }
    setCount(list.length)
    setStatus('done')
    setEmail('')
  }

  return (
    <section id="waitlist" className="section waitlist">
      <h2>{t.title}</h2>
      <p className="waitlist-desc">{t.desc}</p>
      <form onSubmit={handleSubmit} noValidate>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t.placeholder}
          aria-label="이메일 주소"
        />
        <button type="submit" className="btn">
          {t.button}
        </button>
      </form>
      {status === 'error' && (
        <p className="msg error" role="alert">
          {t.error}
        </p>
      )}
      {status === 'done' && (
        <p className="msg ok" role="status">
          {t.done}
        </p>
      )}
      <p className="count">이 브라우저에서 등록된 대기자: {count}명</p>
    </section>
  )
}
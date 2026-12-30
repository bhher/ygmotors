import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import AdminSetup from './AdminSetup'

function AdminLogin() {
  const { user, configured, login, register } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mode, setMode] = useState('login')
  const [error, setError] = useState('')

  if (!configured) {
    return (
      <div className="admin-shell">
        <AdminSetup />
      </div>
    )
  }

  if (user) return <Navigate to="/admin" replace />

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    try {
      if (mode === 'register') {
        await register(email, password)
      } else {
        await login(email, password)
      }
    } catch {
      setError(
        mode === 'register'
          ? '계정을 만들지 못했습니다. 이메일 형식과 비밀번호 6자 이상을 확인해 주세요.'
          : '이메일 또는 비밀번호를 확인해 주세요.',
      )
    }
  }

  return (
    <div className="admin-shell">
      <section className="admin-card">
        <p className="eyebrow">ADMIN</p>
        <h1>{mode === 'register' ? '관리자 계정 만들기' : '관리자 로그인'}</h1>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            이메일
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
          <label>
            비밀번호
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              minLength={6}
              required
            />
          </label>
          {error && <p className="form-error">{error}</p>}
          <button className="btn btn-dark" type="submit">
            {mode === 'register' ? '계정 만들기' : '로그인'}
          </button>
        </form>
        <button
          className="text-link admin-switch"
          type="button"
          onClick={() => {
            setMode((value) => (value === 'login' ? 'register' : 'login'))
            setError('')
          }}
        >
          {mode === 'login' ? '처음이라면 관리자 계정 만들기' : '이미 계정이 있으면 로그인'}
        </button>
      </section>
    </div>
  )
}

export default AdminLogin

import { useState } from 'react'
import { saveFirebaseConfig } from '../../lib/firebase'

function AdminSetup() {
  const [raw, setRaw] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    try {
      const parsed = JSON.parse(raw)
      if (!parsed.apiKey || !parsed.projectId || !parsed.appId) {
        throw new Error('apiKey, projectId, appId가 필요합니다.')
      }
      saveFirebaseConfig(parsed)
      window.location.reload()
    } catch (err) {
      setError(err.message || '설정 형식을 확인해 주세요.')
    }
  }

  return (
    <section className="admin-card">
      <h1>Firebase 연결</h1>
      <p>
        Firebase 콘솔의 웹 앱 설정값을 JSON으로 붙여 넣어 주세요. `.env.local`에
        `VITE_FIREBASE_*` 값을 넣어도 됩니다.
      </p>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          Firebase 설정 JSON
          <textarea
            rows="12"
            value={raw}
            onChange={(event) => setRaw(event.target.value)}
            placeholder={'{\n  "apiKey": "...",\n  "authDomain": "...",\n  "projectId": "...",\n  "storageBucket": "...",\n  "messagingSenderId": "...",\n  "appId": "..."\n}'}
          />
        </label>
        {error && <p className="form-error">{error}</p>}
        <button className="btn btn-dark" type="submit">
          연결하고 새로고침
        </button>
      </form>
    </section>
  )
}

export default AdminSetup

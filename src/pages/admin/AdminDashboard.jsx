import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useContent } from '../../context/ContentContext'

function AdminDashboard() {
  const { posts, inquiries, source, loadInquiries, seedPosts } = useContent()
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    loadInquiries().catch(() => {})
  }, [loadInquiries])

  const handleSeed = async () => {
    setBusy(true)
    setMessage('')
    try {
      await seedPosts()
      setMessage('기존 시공사례와 사이트 정보를 Firebase에 저장했습니다.')
    } catch (error) {
      setMessage(error.message || '저장에 실패했습니다.')
    } finally {
      setBusy(false)
    }
  }

  const newInquiries = inquiries.filter((item) => item.status !== 'done').length

  return (
    <section>
      <p className="eyebrow">DASHBOARD</p>
      <h1>관리자 대시보드</h1>
      <div className="admin-stats">
        <article>
          <strong>{posts.length}</strong>
          <span>시공사례</span>
        </article>
        <article>
          <strong>{inquiries.length}</strong>
          <span>전체 문의</span>
        </article>
        <article>
          <strong>{newInquiries}</strong>
          <span>미처리 문의</span>
        </article>
        <article>
          <strong>{source === 'firebase' ? 'Firebase' : '로컬'}</strong>
          <span>데이터 출처</span>
        </article>
      </div>
      <div className="hero-actions">
        <Link className="btn btn-dark" to="/admin/posts/new">
          새 시공사례
        </Link>
        <Link className="btn btn-outline" to="/admin/inquiries">
          문의 확인
        </Link>
        <button className="btn btn-outline" type="button" onClick={handleSeed} disabled={busy}>
          {busy ? '저장 중...' : '기존 콘텐츠 Firebase에 저장'}
        </button>
      </div>
      {message && <p className="form-success">{message}</p>}
    </section>
  )
}

export default AdminDashboard

import { useEffect } from 'react'
import ZoomImage from '../../components/ZoomImage'
import { useContent } from '../../context/ContentContext'
import { safePhotos } from '../../lib/photos'

function formatDate(value) {
  if (!value) return '-'
  if (typeof value === 'string') return value.replace('T', ' ').slice(0, 16)
  if (value.toDate) return value.toDate().toLocaleString('ko-KR')
  return '-'
}

function AdminInquiries() {
  const { inquiries, loadInquiries, updateInquiry } = useContent()

  useEffect(() => {
    loadInquiries().catch(() => {})
  }, [loadInquiries])

  return (
    <section>
      <p className="eyebrow">INQUIRIES</p>
      <h1>문의 관리</h1>
      {inquiries.length === 0 ? (
        <p className="empty-state">아직 접수된 문의가 없습니다.</p>
      ) : (
        <div className="admin-inquiry-list">
          {inquiries.map((item) => (
            <article key={item.id} className="admin-card">
              <p className="eyebrow">{item.status === 'done' ? '처리 완료' : '새 문의'}</p>
              <h2>{item.name || '이름 없음'}</h2>
              <p>
                전화번호:{' '}
                {item.phone ? (
                  <a className="admin-phone" href={`tel:${String(item.phone).replace(/[^\d+]/g, '')}`}>
                    {String(item.phone)}
                  </a>
                ) : (
                  '-'
                )}
              </p>
              <p>차종: {item.car || '-'}</p>
              <p className="admin-message">{item.message || '-'}</p>
              {safePhotos(item.photos).length > 0 && (
                <div className="photo-list admin-photos">
                  {safePhotos(item.photos).map((src, index) => (
                    <ZoomImage key={index} src={src} alt={`첨부 사진 ${index + 1}`} />
                  ))}
                </div>
              )}
              <p>{formatDate(item.createdAt)}</p>
              {item.status !== 'done' && (
                <button
                  className="btn btn-dark"
                  type="button"
                  onClick={() => updateInquiry(item.id, { status: 'done' }).then(loadInquiries)}
                >
                  처리 완료
                </button>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default AdminInquiries

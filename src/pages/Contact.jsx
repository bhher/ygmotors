import { useState } from 'react'
import { MapPin, MessageCircle, Phone } from 'lucide-react'
import Seo from '../components/Seo'
import { useContent } from '../context/ContentContext'

function Contact() {
  const { site, configured, saveInquiry } = useContent()
  const [form, setForm] = useState({
    name: '',
    car: '',
    message: '',
  })
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')

  const inquiryText = `[YG모터스 상담]
이름: ${form.name || '-'}
차종: ${form.car || '-'}
내용: ${form.message || '-'}`

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setStatus('')

    if (!form.name.trim() || !form.message.trim()) {
      setError('이름과 문의 내용을 입력해 주세요.')
      return
    }

    try {
      if (configured) {
        await saveInquiry(form)
        setStatus('문의가 접수되었습니다. 확인 후 연락드리겠습니다.')
        setForm({ name: '', car: '', message: '' })
        return
      }

      await navigator.clipboard.writeText(inquiryText)
      setStatus('상담 내용이 복사되었습니다. 카카오톡 또는 문자로 보내 주세요.')
    } catch {
      setError('문의 저장에 실패했습니다. 전화 또는 카카오톡으로 문의해 주세요.')
    }
  }

  return (
    <>
      <Seo
        title={`문의 | ${site.name}`}
        description={`${site.name} 상담 전화 ${site.phone}, ${site.address}`}
      />

      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">CONTACT</p>
          <h1>문의하기</h1>
          <p>손상 사진과 차종을 알려주시면 수리 방향을 안내해 드립니다.</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-card">
            <Phone size={20} />
            <h2>전화 상담</h2>
            <a href={site.phoneHref}>{site.phone}</a>
            <p>{site.hoursNote}</p>
          </div>
          <div className="contact-card">
            <MessageCircle size={20} />
            <h2>카카오톡 상담</h2>
            <a href={site.kakaoUrl} target="_blank" rel="noreferrer">
              카카오톡으로 상담하기
            </a>
            <p>사진과 차종을 보내주시면 수리 방향을 빠르게 안내해 드립니다.</p>
          </div>
          <div className="contact-card">
            <MapPin size={20} />
            <h2>오시는 길</h2>
            <p>{site.address}</p>
            <a href={site.mapUrl} target="_blank" rel="noreferrer">
              네이버 지도에서 보기
            </a>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container contact-form-wrap">
          <div>
            <h2>상담 내용 남기기</h2>
            <p>
              차종과 손상 내용을 남겨 주시면 확인 후 연락드립니다. 바로 상담이 필요하시면
              전화 또는 카카오톡을 이용해 주세요.
            </p>
            <ol className="guide-list">
              <li>차종과 연식</li>
              <li>손상 부위 전체 사진과 근접 사진</li>
              <li>보험 접수 여부와 희망 일정</li>
            </ol>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              이름
              <input name="name" value={form.name} onChange={handleChange} required />
            </label>
            <label>
              차종
              <input name="car" value={form.car} onChange={handleChange} placeholder="예: GV70" />
            </label>
            <label>
              문의 내용
              <textarea
                name="message"
                rows="5"
                value={form.message}
                onChange={handleChange}
                placeholder="손상 부위와 보험 처리 여부를 적어 주세요."
                required
              />
            </label>
            {error && <p className="form-error">{error}</p>}
            {status && <p className="form-success">{status}</p>}
            <div className="hero-actions">
              <button className="btn btn-dark" type="submit">
                문의 보내기
              </button>
              <a className="btn btn-kakao" href={site.kakaoUrl} target="_blank" rel="noreferrer">
                카톡상담
              </a>
              <a className="btn btn-outline" href={site.phoneHref}>
                전화하기
              </a>
            </div>
          </form>
        </div>
      </section>
    </>
  )
}

export default Contact

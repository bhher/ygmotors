import { useRef, useState } from 'react'
import { ImagePlus, MapPin, MessageCircle, Phone, X } from 'lucide-react'
import Seo from '../components/Seo'
import PhotoGuide from '../components/PhotoGuide'
import { useContent } from '../context/ContentContext'
import { MAX_PHOTOS, compressPhoto } from '../lib/photos'

const emptyForm = { name: '', phone: '', car: '', message: '' }

function formatPhone(value) {
  const digits = value.replace(/\D/g, '').slice(0, 11)
  if (digits.startsWith('02')) {
    if (digits.length < 3) return digits
    if (digits.length < 6) return `${digits.slice(0, 2)}-${digits.slice(2)}`
    const area = digits.slice(0, 10)
    const mid = area.length === 10 ? 6 : 5
    return `02-${area.slice(2, mid)}-${area.slice(mid)}`
  }
  if (digits.length < 4) return digits
  if (digits.length < 8) return `${digits.slice(0, 3)}-${digits.slice(3)}`
  const mid = digits.length === 11 ? 7 : 6
  return `${digits.slice(0, 3)}-${digits.slice(3, mid)}-${digits.slice(mid)}`
}

function isValidPhone(value) {
  return /^0\d{8,10}$/.test(value.replace(/\D/g, ''))
}

function Contact() {
  const { site, configured, saveInquiry } = useContent()
  const [form, setForm] = useState(emptyForm)
  const [photos, setPhotos] = useState([])
  const [processing, setProcessing] = useState(false)
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')
  const phoneRef = useRef(null)

  const inquiryText = `[YG모터스 상담]
이름: ${form.name || '-'}
전화번호: ${form.phone || '-'}
차종: ${form.car || '-'}
내용: ${form.message || '-'}`

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: name === 'phone' ? formatPhone(value) : value }))
  }

  const handlePhotos = async (event) => {
    const files = Array.from(event.target.files || [])
    event.target.value = ''
    if (!files.length) return

    setError('')
    setStatus('')
    const room = MAX_PHOTOS - photos.length
    const problems = []
    if (files.length > room) problems.push(`사진은 최대 ${MAX_PHOTOS}장까지 첨부할 수 있습니다.`)

    setProcessing(true)
    const added = []
    for (const file of files.slice(0, room)) {
      try {
        added.push({ id: `${Date.now()}-${Math.random()}`, src: await compressPhoto(file) })
      } catch (err) {
        problems.push(err.message)
      }
    }
    setPhotos((prev) => [...prev, ...added].slice(0, MAX_PHOTOS))
    setProcessing(false)
    if (problems.length) setError(problems.join(' '))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (sending || processing) return
    setError('')
    setStatus('')

    if (!form.name.trim() || !form.message.trim()) {
      setError('이름과 문의 내용을 입력해 주세요.')
      return
    }
    if (!isValidPhone(form.phone)) {
      setError('연락받으실 전화번호를 정확히 입력해 주세요.')
      phoneRef.current?.focus()
      return
    }

    setSending(true)
    try {
      if (configured) {
        await saveInquiry({
          name: form.name.trim(),
          phone: form.phone,
          car: form.car.trim(),
          message: form.message.trim(),
          photos: photos.map((photo) => photo.src),
        })
        setStatus('문의가 접수되었습니다. 확인 후 연락드리겠습니다.')
        setForm(emptyForm)
        setPhotos([])
        return
      }

      await navigator.clipboard.writeText(inquiryText)
      setStatus('상담 내용이 복사되었습니다. 카카오톡 또는 문자로 사진과 함께 보내 주세요.')
    } catch {
      setError('문의 저장에 실패했습니다. 전화 또는 카카오톡으로 문의해 주세요.')
    } finally {
      setSending(false)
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
            <a className="btn btn-naver" href={site.mapUrl} target="_blank" rel="noreferrer">
              네이버 지도에서 보기
            </a>
          </div>
        </div>
      </section>

      <section className="section section-muted" id="inquiry">
        <div className="container contact-form-wrap">
          <div className="contact-intro">
            <h2>상담 내용 남기기</h2>
            <p>
              연락처와 손상 사진을 남겨 주시면 확인 후 연락드립니다. 바로 상담이 필요하시면
              전화 또는 카카오톡을 이용해 주세요.
            </p>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              <span>이름 <em className="required">필수</em></span>
              <input name="name" value={form.name} onChange={handleChange} autoComplete="name" maxLength={40} required />
            </label>
            <label>
              <span>전화번호 <em className="required">필수</em></span>
              <input
                ref={phoneRef}
                name="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="010-1234-5678"
                required
              />
            </label>
            <label>
              차종
              <input name="car" value={form.car} onChange={handleChange} placeholder="예: GV70" maxLength={60} />
            </label>
            <fieldset className="photo-field">
              <legend>
                손상 부위 사진 <span className="field-hint">선택 · {photos.length}/{MAX_PHOTOS}장</span>
              </legend>
              <div className="photo-list">
                {photos.map((photo, index) => (
                  <div key={photo.id} className="photo-item">
                    <img src={photo.src} alt={`첨부한 사진 ${index + 1}`} />
                    <button
                      type="button"
                      aria-label={`첨부한 사진 ${index + 1} 삭제`}
                      onClick={() => {
                        setError('')
                        setPhotos((prev) => prev.filter((item) => item.id !== photo.id))
                      }}
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
                {photos.length < MAX_PHOTOS && (
                  <label className="photo-add">
                    <ImagePlus size={22} aria-hidden="true" />
                    <span>{processing ? '처리 중...' : '사진 첨부'}</span>
                    <input
                      className="sr-only"
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handlePhotos}
                      disabled={processing || sending}
                    />
                  </label>
                )}
              </div>
              <p className="field-hint">전체 사진, 근접 사진, 비스듬한 각도 사진을 올려 주세요.</p>
            </fieldset>
            <label>
              <span>문의 내용 <em className="required">필수</em></span>
              <textarea
                name="message"
                rows="5"
                value={form.message}
                onChange={handleChange}
                placeholder="손상 부위와 보험 처리 여부를 적어 주세요."
                maxLength={2000}
                required
              />
            </label>
            {error && <p className="form-error" role="alert">{error}</p>}
            {status && <p className="form-success" role="status">{status}</p>}
            <div className="hero-actions">
              <button className="btn btn-dark" type="submit" disabled={sending || processing}>
                {sending ? '보내는 중...' : '문의 보내기'}
              </button>
              <a className="btn btn-kakao" href={site.kakaoUrl} target="_blank" rel="noreferrer">
                카톡상담
              </a>
              <a className="btn btn-outline" href={site.phoneHref}>
                전화하기
              </a>
            </div>
          </form>
          <div className="contact-guide">
            <h3 className="contact-guide-title">상담 사진 찍는 법</h3>
            <PhotoGuide compact />
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact

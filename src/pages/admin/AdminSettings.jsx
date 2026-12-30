import { useEffect, useState } from 'react'
import { useContent } from '../../context/ContentContext'

function AdminSettings() {
  const { site, saveSite } = useContent()
  const [form, setForm] = useState(site)
  const [message, setMessage] = useState('')

  useEffect(() => {
    setForm(site)
  }, [site])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setMessage('')
    try {
      const phoneHref = `tel:${String(form.phone || '').replaceAll('-', '')}`
      await saveSite({ ...form, phoneHref })
      setMessage('사이트 정보를 저장했습니다.')
    } catch (error) {
      setMessage(error.message || '저장에 실패했습니다.')
    }
  }

  return (
    <section>
      <p className="eyebrow">SETTINGS</p>
      <h1>사이트 설정</h1>
      <form className="contact-form admin-form" onSubmit={handleSubmit}>
        <label>
          상호
          <input name="name" value={form.name || ''} onChange={handleChange} />
        </label>
        <label>
          영문 상호
          <input name="nameEn" value={form.nameEn || ''} onChange={handleChange} />
        </label>
        <label>
          대표자
          <input name="owner" value={form.owner || ''} onChange={handleChange} />
        </label>
        <label>
          전화번호
          <input name="phone" value={form.phone || ''} onChange={handleChange} />
        </label>
        <label>
          카카오톡 상담 주소
          <input name="kakaoUrl" value={form.kakaoUrl || ''} onChange={handleChange} />
        </label>
        <label>
          주소
          <input name="address" value={form.address || ''} onChange={handleChange} />
        </label>
        <label>
          블로그 주소
          <input name="blogUrl" value={form.blogUrl || ''} onChange={handleChange} />
        </label>
        <label>
          지도 주소
          <input name="mapUrl" value={form.mapUrl || ''} onChange={handleChange} />
        </label>
        <label>
          상담 안내
          <textarea name="hoursNote" rows="3" value={form.hoursNote || ''} onChange={handleChange} />
        </label>
        <label>
          사이트 설명
          <textarea name="description" rows="3" value={form.description || ''} onChange={handleChange} />
        </label>
        <button className="btn btn-dark" type="submit">
          저장
        </button>
        {message && <p className="form-success">{message}</p>}
      </form>
    </section>
  )
}

export default AdminSettings

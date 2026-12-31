import { useEffect, useState } from 'react'
import { useContent } from '../../context/ContentContext'

const trustFields = [
  ['trustCareer', '경력'],
  ['trustInsurance', '보험수리'],
  ['trustWarranty', '보증'],
  ['trustSameDay', '당일 출고'],
]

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
          네이버 지도 주소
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
        <h2>첫 화면 신뢰 지표</h2>
        <p className="field-hint">제목을 비워 두면 해당 항목이 숨겨집니다.</p>
        {trustFields.map(([key, label]) => (
          <fieldset key={key} className="photo-field admin-fieldset">
            <legend>{label}</legend>
            <label>
              제목
              <input name={key} value={form[key] || ''} onChange={handleChange} />
            </label>
            <label>
              설명
              <input name={`${key}Text`} value={form[`${key}Text`] || ''} onChange={handleChange} />
            </label>
          </fieldset>
        ))}
        <button className="btn btn-dark" type="submit">
          저장
        </button>
        {message && <p className="form-success">{message}</p>}
      </form>
    </section>
  )
}

export default AdminSettings

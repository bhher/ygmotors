import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useContent } from '../../context/ContentContext'
import { categories } from '../../data/categories'
import { findPostById, normalizePost, slugify } from '../../lib/posts'
import { compressPhoto } from '../../lib/photos'

const emptyPost = {
  id: '',
  title: '',
  date: new Date().toISOString().slice(0, 10),
  category: 'bumper',
  tags: '',
  summary: '',
  content: '',
  duration: '',
  costRange: '',
  estimateNote: '',
  beforeImage: '',
  afterImage: '',
  thumbnail: '',
  gallery: '',
  naverUrl: '',
  featured: false,
  popular: false,
}

function AdminPostEdit() {
  const { postId } = useParams()
  const navigate = useNavigate()
  const { posts, savePost } = useContent()
  const existing = postId && postId !== 'new' ? findPostById(posts, postId) : null
  const initial = useMemo(() => {
    if (!existing) return emptyPost
    return {
      ...emptyPost,
      ...existing,
      tags: existing.tags.join(', '),
      content: existing.content.join('\n\n'),
      gallery: existing.gallery.join('\n'),
    }
  }, [existing])
  const [form, setForm] = useState(initial)
  const [error, setError] = useState('')

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleUpload = async (event) => {
    const { name, files } = event.target
    const file = files?.[0]
    event.target.value = ''
    if (!file) return
    setError('')
    try {
      const src = await compressPhoto(file)
      setForm((prev) => ({ ...prev, [name]: src }))
    } catch (err) {
      setError(err.message)
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    const id = form.id || slugify(form.title) || `post-${Date.now()}`
    const post = normalizePost({
      ...form,
      id,
      tags: form.tags.split(',').map((item) => item.trim()).filter(Boolean),
      content: form.content.split(/\n{2,}/).map((item) => item.trim()).filter(Boolean),
      gallery: form.gallery.split('\n').map((item) => item.trim()).filter(Boolean),
    })

    try {
      await savePost(post)
      navigate('/admin/posts')
    } catch (err) {
      setError(err.message || '저장에 실패했습니다.')
    }
  }

  return (
    <section>
      <p className="eyebrow">POST</p>
      <h1>{existing ? '시공사례 수정' : '새 시공사례'}</h1>
      <form className="contact-form admin-form" onSubmit={handleSubmit}>
        <label>
          제목
          <input name="title" value={form.title} onChange={handleChange} required />
        </label>
        <label>
          주소용 ID
          <input
            name="id"
            value={form.id}
            onChange={handleChange}
            placeholder="비워 두면 제목으로 만듭니다"
            disabled={Boolean(existing)}
          />
        </label>
        <label>
          날짜
          <input name="date" type="date" value={form.date} onChange={handleChange} required />
        </label>
        <label>
          카테고리
          <select name="category" value={form.category} onChange={handleChange}>
            {categories
              .filter((item) => item.id !== 'all')
              .map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
          </select>
        </label>
        <label>
          태그
          <input name="tags" value={form.tags} onChange={handleChange} placeholder="GV70, 부분도색" />
        </label>
        <label>
          요약
          <textarea name="summary" rows="3" value={form.summary} onChange={handleChange} />
        </label>
        <label>
          본문
          <textarea
            name="content"
            rows="8"
            value={form.content}
            onChange={handleChange}
            placeholder="문단 사이는 빈 줄로 구분해 주세요."
          />
        </label>
        <label>
          소요 기간
          <input name="duration" value={form.duration} onChange={handleChange} placeholder="예: 2~3일 (비워 두면 '상담 후 안내')" />
        </label>
        <label>
          비용 범위
          <input name="costRange" value={form.costRange} onChange={handleChange} placeholder="예: 25~40만 원 (비워 두면 '상담 후 안내')" />
        </label>
        <label>
          기간 · 비용 안내 문구
          <textarea name="estimateNote" rows="2" value={form.estimateNote} onChange={handleChange} />
        </label>
        {[
          ['beforeImage', '비포(수리 전) 사진'],
          ['afterImage', '애프터(수리 후) 사진'],
        ].map(([name, label]) => (
          <fieldset key={name} className="photo-field admin-fieldset">
            <legend>{label}</legend>
            {form[name] && <img className="admin-preview" src={form[name]} alt={label} />}
            <label>
              사진 올리기
              <input name={name} type="file" accept="image/*" onChange={handleUpload} />
            </label>
            {form[name].startsWith('data:') ? (
              <button
                className="btn btn-outline"
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, [name]: '' }))}
              >
                올린 사진 삭제
              </button>
            ) : (
              <label>
                또는 이미지 경로
                <input name={name} value={form[name]} onChange={handleChange} placeholder="/images/compare/..." />
              </label>
            )}
          </fieldset>
        ))}
        <p className="field-hint">비포와 애프터 사진이 모두 있어야 전후 비교가 표시됩니다.</p>
        <label>
          대표 이미지 경로
          <input name="thumbnail" value={form.thumbnail} onChange={handleChange} placeholder="/images/posts/..." />
        </label>
        <label>
          작업 사진 경로
          <textarea
            name="gallery"
            rows="4"
            value={form.gallery}
            onChange={handleChange}
            placeholder="한 줄에 하나씩 입력"
          />
        </label>
        <label>
          네이버 원문 주소
          <input name="naverUrl" value={form.naverUrl} onChange={handleChange} />
        </label>
        <label className="check-row">
          <input name="featured" type="checkbox" checked={form.featured} onChange={handleChange} />
          추천 글로 표시
        </label>
        <label className="check-row">
          <input name="popular" type="checkbox" checked={form.popular} onChange={handleChange} />
          인기 글로 표시
        </label>
        {error && <p className="form-error">{error}</p>}
        <div className="hero-actions">
          <button className="btn btn-dark" type="submit">
            저장
          </button>
          <Link className="btn btn-outline" to="/admin/posts">
            목록으로
          </Link>
        </div>
      </form>
    </section>
  )
}

export default AdminPostEdit

import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import Seo from '../components/Seo'
import PostCard from '../components/PostCard'
import { categories } from '../data/categories'
import { useContent } from '../context/ContentContext'

function Posts() {
  const { posts, site } = useContent()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase()
    return posts.filter((post) => {
      const matchCategory = category === 'all' || post.category === category
      const haystack = `${post.title} ${post.originalTitle || ''} ${post.summary} ${post.tags.join(' ')}`.toLowerCase()
      const matchQuery = !keyword || haystack.includes(keyword)
      return matchCategory && matchQuery
    })
  }, [posts, query, category])

  return (
    <>
      <Seo
        title={`시공사례 | ${site.name}`}
        description="YG모터스 자동차 외형복원, 범퍼, 도어, 보험수리 시공 후기 목록"
      />

      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">WORKS</p>
          <h1>시공사례</h1>
          <p>블로그에 공개된 실제 작업 후기를 카테고리별로 모았습니다.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="toolbar">
            <label className="search-box">
              <Search size={18} aria-hidden="true" />
              <span className="sr-only">게시글 검색</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="차종, 부위, 보험수리 검색"
              />
            </label>
            <div className="filter-row" role="tablist" aria-label="카테고리 필터">
              {categories.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={category === item.id ? 'chip is-active' : 'chip'}
                  onClick={() => setCategory(item.id)}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          <p className="result-count">
            {filtered.length}건의 시공사례 · 기간과 비용은 참고용이며 실제 견적은 상담 후 안내합니다.
          </p>

          {filtered.length > 0 ? (
            <div className="post-grid">
              {filtered.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <p className="empty-state">검색 결과가 없습니다. 다른 검색어나 카테고리를 선택해 주세요.</p>
          )}
        </div>
      </section>
    </>
  )
}

export default Posts

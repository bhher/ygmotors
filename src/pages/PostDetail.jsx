import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import Seo from '../components/Seo'
import PostCard from '../components/PostCard'
import BeforeAfter from '../components/BeforeAfter'
import CaseFacts from '../components/CaseFacts'
import { categories } from '../data/categories'
import { useContent } from '../context/ContentContext'
import { findPostById, getAdjacentPosts, getRelatedPosts } from '../lib/posts'

function PostDetail() {
  const { postId } = useParams()
  const { posts, site } = useContent()
  const post = findPostById(posts, postId)

  if (!post) {
    return (
      <section className="section">
        <div className="container empty-state">
          <h1>게시글을 찾을 수 없습니다</h1>
          <Link to="/posts">목록으로 돌아가기</Link>
        </div>
      </section>
    )
  }

  const categoryName =
    categories.find((item) => item.id === post.category)?.name || '시공사례'
  const { prev, next } = getAdjacentPosts(posts, post.id)
  const related = getRelatedPosts(posts, post)

  return (
    <>
      <Seo title={`${post.title} | ${site.name}`} description={post.summary} />

      <article className="section">
        <div className="container article">
          <p className="eyebrow">{categoryName}</p>
          <h1>{post.title}</h1>
          <p className="article-meta">
            <time dateTime={post.date}>{post.date.replaceAll('-', '. ')}</time>
            <span>{post.tags.join(' · ')}</span>
          </p>
          {post.beforeImage && post.afterImage ? (
            <BeforeAfter post={post} large />
          ) : (
            <img className="article-cover" src={post.thumbnail} alt="" />
          )}
          <div className="case-facts-box">
            <CaseFacts post={post} large />
            <p>
              {post.estimateNote ? `${post.estimateNote} ` : ''}
              실제 기간과 비용은 차량 상태를 확인한 뒤 안내해 드립니다.
            </p>
          </div>
          <p className="article-summary">{post.summary}</p>
          {post.content.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          {post.gallery.length > 0 && (
            <div className="gallery">
              <h2>작업 사진</h2>
              <div className="gallery-grid">
                {post.gallery.map((src) => (
                  <img key={src} src={src} alt="" loading="lazy" />
                ))}
              </div>
            </div>
          )}

          <div className="hero-actions">
            <Link className="btn btn-dark" to="/contact#inquiry">
              비슷한 수리 문의하기
            </Link>
            {post.naverUrl && (
              <a className="btn btn-outline" href={post.naverUrl} target="_blank" rel="noreferrer">
                네이버 원문 보기
                <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>
      </article>

      <nav className="container pager" aria-label="이전 글 다음 글">
        {prev ? (
          <Link to={`/posts/${prev.id}`}>
            <ArrowLeft size={16} />
            <span>
              이전 글
              <strong>{prev.title}</strong>
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/posts/${next.id}`} className="next">
            <span>
              다음 글
              <strong>{next.title}</strong>
            </span>
            <ArrowRight size={16} />
          </Link>
        ) : (
          <span />
        )}
      </nav>

      {related.length > 0 && (
        <section className="section section-muted">
          <div className="container">
            <div className="section-head">
              <h2>관련 게시글</h2>
            </div>
            <div className="post-grid">
              {related.map((item) => (
                <PostCard key={item.id} post={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}

export default PostDetail

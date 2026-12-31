import { Link } from 'react-router-dom'
import { categories } from '../data/categories'
import BeforeAfter from './BeforeAfter'
import CaseFacts from './CaseFacts'

function PostCard({ post }) {
  const categoryName =
    categories.find((item) => item.id === post.category)?.name || '시공사례'
  const hasCompare = Boolean(post.beforeImage && post.afterImage)

  return (
    <article className="post-card">
      <Link to={`/posts/${post.id}`} className="post-card-media" tabIndex={-1} aria-hidden="true">
        {hasCompare ? <BeforeAfter post={post} /> : <img src={post.thumbnail} alt="" loading="lazy" />}
      </Link>
      <div className="post-card-body">
        <p className="eyebrow">{categoryName}</p>
        <h3>
          <Link to={`/posts/${post.id}`}>{post.title}</Link>
        </h3>
        <p className="post-card-summary">{post.summary}</p>
        <CaseFacts post={post} />
        <time dateTime={post.date}>{post.date.replaceAll('-', '. ')}</time>
      </div>
    </article>
  )
}

export default PostCard

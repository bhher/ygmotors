import { Link } from 'react-router-dom'
import { categories } from '../data/categories'

function PostCard({ post }) {
  const categoryName =
    categories.find((item) => item.id === post.category)?.name || '시공사례'

  return (
    <article className="post-card">
      <Link to={`/posts/${post.id}`} className="post-card-media">
        <img src={post.thumbnail} alt="" loading="lazy" />
      </Link>
      <div className="post-card-body">
        <p className="eyebrow">{categoryName}</p>
        <h3>
          <Link to={`/posts/${post.id}`}>{post.title}</Link>
        </h3>
        <p>{post.summary}</p>
        <time dateTime={post.date}>{post.date.replaceAll('-', '. ')}</time>
      </div>
    </article>
  )
}

export default PostCard

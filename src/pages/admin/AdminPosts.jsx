import { Link } from 'react-router-dom'
import { useContent } from '../../context/ContentContext'
import { categories } from '../../data/categories'

function AdminPosts() {
  const { posts, removePost } = useContent()

  const handleDelete = async (post) => {
    if (!window.confirm(`"${post.title}" 글을 삭제할까요?`)) return
    await removePost(post.id)
  }

  return (
    <section>
      <div className="section-head row">
        <div>
          <p className="eyebrow">POSTS</p>
          <h1>시공사례 관리</h1>
        </div>
        <Link className="btn btn-dark" to="/admin/posts/new">
          새 글 작성
        </Link>
      </div>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>제목</th>
              <th>카테고리</th>
              <th>날짜</th>
              <th>관리</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id}>
                <td>{post.title}</td>
                <td>{categories.find((item) => item.id === post.category)?.name || post.category}</td>
                <td>{post.date}</td>
                <td className="admin-row-actions">
                  <Link to={`/admin/posts/${post.id}`}>수정</Link>
                  <button type="button" onClick={() => handleDelete(post)}>
                    삭제
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default AdminPosts

import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { useContent } from '../context/ContentContext'

function NotFound() {
  const { site } = useContent()

  return (
    <section className="section">
      <Seo title={`페이지를 찾을 수 없습니다 | ${site.name}`} description="요청하신 페이지가 없습니다." />
      <div className="container empty-state">
        <p className="eyebrow">404</p>
        <h1>페이지를 찾을 수 없습니다</h1>
        <p>주소가 바뀌었거나 삭제된 페이지일 수 있습니다.</p>
        <Link className="btn btn-dark" to="/">
          홈으로 이동
        </Link>
      </div>
    </section>
  )
}

export default NotFound

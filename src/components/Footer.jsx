import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { useContent } from '../context/ContentContext'

function Footer() {
  const { site } = useContent()

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-brand">{site.nameEn}</p>
          <p>{site.name} · {site.tagline}</p>
          <p>{site.address}</p>
          <p>
            <a className="text-link footer-map" href={site.mapUrl} target="_blank" rel="noreferrer">
              <MapPin size={16} aria-hidden="true" />
              네이버 지도에서 보기
            </a>
          </p>
        </div>
        <div>
          <p>상담 전화</p>
          <a href={site.phoneHref}>{site.phone}</a>
          <p>
            <a href={site.kakaoUrl} target="_blank" rel="noreferrer">
              카카오톡 상담
            </a>
          </p>
          <p>
            <a href={site.blogUrl} target="_blank" rel="noreferrer">
              네이버 블로그
            </a>
          </p>
        </div>
        <div className="footer-links">
          <Link to="/about">소개</Link>
          <Link to="/posts">시공사례</Link>
          <Link to="/contact">문의</Link>
        </div>
      </div>
      <div className="container footer-copy">
        © 2026 {site.name}. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer

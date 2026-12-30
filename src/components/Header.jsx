import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, MessageCircle, Phone, X } from 'lucide-react'
import Navigation from './Navigation'
import { useContent } from '../context/ContentContext'

function Header() {
  const { site } = useContent()
  const [open, setOpen] = useState(false)

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo" onClick={() => setOpen(false)}>
          <img src="/images/profile.jpg" alt="" width="40" height="40" />
          <span>
            <strong>{site.nameEn}</strong>
            <em>{site.tagline}</em>
          </span>
        </Link>

        <div className="header-desktop">
          <Navigation />
          <a className="header-kakao" href={site.kakaoUrl} target="_blank" rel="noreferrer">
            <MessageCircle size={16} aria-hidden="true" />
            카톡상담
          </a>
          <a className="header-phone" href={site.phoneHref}>
            <Phone size={16} aria-hidden="true" />
            {site.phone}
          </a>
        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="mobile-menu">
          <Navigation onNavigate={() => setOpen(false)} />
          <a className="header-kakao" href={site.kakaoUrl} target="_blank" rel="noreferrer">
            <MessageCircle size={16} aria-hidden="true" />
            카톡상담
          </a>
          <a className="header-phone" href={site.phoneHref}>
            <Phone size={16} aria-hidden="true" />
            {site.phone}
          </a>
        </div>
      )}
    </header>
  )
}

export default Header

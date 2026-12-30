import { NavLink } from 'react-router-dom'

const menus = [
  { to: '/', label: '홈' },
  { to: '/about', label: '소개' },
  { to: '/posts', label: '시공사례' },
  { to: '/contact', label: '문의' },
]

function Navigation({ onNavigate }) {
  return (
    <nav className="nav" aria-label="주요 메뉴">
      {menus.map((menu) => (
        <NavLink
          key={menu.to}
          to={menu.to}
          end={menu.to === '/'}
          className={({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')}
          onClick={onNavigate}
        >
          {menu.label}
        </NavLink>
      ))}
    </nav>
  )
}

export default Navigation

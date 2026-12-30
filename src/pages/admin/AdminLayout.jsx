import { NavLink, Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

function AdminLayout() {
  const { user, ready, configured, logout } = useAuth()

  if (!ready) return <div className="admin-shell">불러오는 중...</div>
  if (!configured || !user) return <Navigate to="/admin/login" replace />

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <strong>YG MOTORS</strong>
        <nav>
          <NavLink to="/admin" end>
            대시보드
          </NavLink>
          <NavLink to="/admin/posts">시공사례</NavLink>
          <NavLink to="/admin/inquiries">문의</NavLink>
          <NavLink to="/admin/settings">사이트 설정</NavLink>
          <NavLink to="/">사이트 보기</NavLink>
        </nav>
        <button type="button" className="btn btn-outline" onClick={logout}>
          로그아웃
        </button>
      </aside>
      <div className="admin-main">
        <Outlet />
      </div>
    </div>
  )
}

export default AdminLayout

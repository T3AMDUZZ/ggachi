import { NavLink, Link } from 'react-router-dom'
import Icon from './Icons'

export default function Navbar() {
  return (
    <header className="nav">
      <div className="nav__inner">
        <Link to="/" className="nav__logo">
          <span className="nav__logo-mark">
            <Icon name="mug" size={19} />
          </span>
          까치커피바
        </Link>
        <nav className="nav__links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'is-active' : '')}>
            홈
          </NavLink>
          <NavLink to="/menu" className={({ isActive }) => (isActive ? 'is-active' : '')}>
            메뉴
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

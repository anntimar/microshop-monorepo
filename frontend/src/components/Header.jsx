import { NavLink, Link } from 'react-router-dom'
export default function Header(){
  const navClass = ({isActive}) => isActive ? 'active' : ''
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="brand">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M3 7h18M5 7l2 12h10l2-12" stroke="#ec4899" strokeWidth="2" strokeLinecap="round"/><circle cx="9" cy="20" r="1.5" fill="#ec4899"/><circle cx="15" cy="20" r="1.5" fill="#ec4899"/></svg>
          <span>MicroShop</span>
        </Link>
        <nav className="nav">
          <NavLink to="/" className={navClass} end>Home</NavLink>
          <NavLink to="/cart" className={navClass}>Carrinho</NavLink>
          <NavLink to="/checkout" className={navClass}>Checkout</NavLink>
          <NavLink to="/login" className={navClass}>Login</NavLink>
        </nav>
      </div>
    </header>
  )
}

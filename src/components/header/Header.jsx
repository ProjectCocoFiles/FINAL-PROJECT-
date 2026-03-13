// Optional
// 1. Improve the spacing/width of the grid/flex to be 
// more accurate with the original design 
// (the elements just be anchroed all the way to both ends)

import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useCart } from '../../context/CartContext.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import './Header.css'

function Header() {
  const { cartCount } = useCart()
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  function handleLogout() {
    logout()
    navigate('/')
    setMenuOpen(false)
  }

  function isActive(path) {
    return location.pathname === path ? 'header-nav-link--active' : ''
  }

  return (
    <header className="header">
      <div className="container header-inner">

        {/* Logo */}
        <Link to="/" className="header-logo" onClick={() => setMenuOpen(false)}>
          <div className="header-logo-icon">🥥</div>
          <div className="header-logo-text">
            <span className="header-logo-name">CocoFiber Philippines</span>
            <span className="header-logo-sub">Sustainable Coir Products</span>
          </div>
        </Link>

        {/* Nav */}
        <nav className={`header-nav ${menuOpen ? 'header-nav--open' : ''}`}>
          <Link to="/" className={`header-nav-link ${isActive('/')}`} onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/storefront" className={`header-nav-link ${isActive('/storefront')}`} onClick={() => setMenuOpen(false)}>Storefront</Link>
          <Link to="/products" className={`header-nav-link ${isActive('/products')}`} onClick={() => setMenuOpen(false)}>Products</Link>
          {user && (
            <>
              <Link to="/transactions" className={`header-nav-link ${isActive('/transactions')}`} onClick={() => setMenuOpen(false)}>Orders</Link>
              <Link to="/profile" className={`header-nav-link ${isActive('/profile')}`} onClick={() => setMenuOpen(false)}>Profile</Link>
            </>
          )}
        </nav>

        {/* Actions */}
        <div className="header-actions">
          <Link to="/cart" className="header-cart" onClick={() => setMenuOpen(false)}>
            🛒
            {cartCount > 0 && <span className="header-cart-badge">{cartCount}</span>}
          </Link>

          {user ? (
            <button className="header-btn" onClick={handleLogout}>Logout</button>
          ) : (
            <Link to="/login" className="header-btn" onClick={() => setMenuOpen(false)}>Login</Link>
          )}

          {/* Hamburger */}
          <button
            className="header-hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>

      </div>
    </header>
  )
}

export default Header
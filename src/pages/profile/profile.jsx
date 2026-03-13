// Optionals
//
// 1. Maybe improve the color scheme? not good at this stuff -- JLG
// 2. Change the icons to proper imgs
// 3. Make the brown banner with "My profile" a component, 
// it repeats along side: storefront, products & transact hist 

import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Header from '../../components/Header/Header.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import './Profile.css'

function Profile() {
  const { user, logout, updateProfile } = useAuth()
  const navigate = useNavigate()
  const [editing, setEditing] = useState(false)
  const [saved, setSaved] = useState(false)

  const [form, setForm] = useState({
    name: user?.name || '',
    address: user?.address || '',
    mobile: user?.mobile || '',
  })

  if (!user) {
    return (
      <div className="profile">
        <Header />
        <main className="container profile-login-prompt">
          <div className="profile-login-card">
            <div className="profile-login-icon">👤</div>
            <h2>Login Required</h2>
            <p>Please login to view your profile.</p>
            <Link to="/login" className="profile-btn profile-btn--primary">Login</Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSave(e) {
    e.preventDefault()
    updateProfile(form)
    setEditing(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  function handleLogout() {
    logout()
    navigate('/')
  }

  const initials = user.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : '??'

  return (
    <div className="profile">
      <Header />

      <div className="profile-banner">
        <div className="container">
          <h1>My Profile</h1>
          <p>Manage your account information</p>
        </div>
      </div>

      <main className="container profile-main">

        <div className="profile-content">

          {/* Left - Avatar */}
          <div className="profile-sidebar">
            <div className="profile-avatar-wrap">
              <div className="profile-avatar">{initials}</div>
            </div>
            <h2 className="profile-name">{user.name}</h2>
            <p className="profile-email">{user.email}</p>

            <nav className="profile-nav">
              <Link to="/profile" className="profile-nav-link profile-nav-link--active">👤 My Profile</Link>
              <Link to="/transactions" className="profile-nav-link">📋 Order History</Link>
              <Link to="/cart" className="profile-nav-link">🛒 Shopping Cart</Link>
            </nav>

            <button className="profile-logout-btn" onClick={handleLogout}>
              🚪 Logout
            </button>
          </div>

          {/* Right - Info */}
          <div className="profile-info">

            {saved && (
              <div className="profile-saved-msg">
                ✅ Profile updated successfully!
              </div>
            )}

            <div className="profile-section">
              <div className="profile-section-header">
                <h3>Account Information</h3>
                {!editing && (
                  <button
                    className="profile-edit-btn"
                    onClick={() => setEditing(true)}
                  >
                    ✏️ Edit
                  </button>
                )}
              </div>

              {editing ? (
                <form className="profile-form" onSubmit={handleSave}>
                  <div className="profile-field">
                    <label className="profile-label">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      className="profile-input"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="profile-field">
                    <label className="profile-label">Email Address</label>
                    <input
                      type="email"
                      className="profile-input profile-input--disabled"
                      value={user.email}
                      disabled
                    />
                    <span className="profile-hint">Email cannot be changed</span>
                  </div>

                  <div className="profile-field">
                    <label className="profile-label">Address</label>
                    <input
                      type="text"
                      name="address"
                      className="profile-input"
                      value={form.address}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="profile-field">
                    <label className="profile-label">Mobile Number</label>
                    <input
                      type="tel"
                      name="mobile"
                      className="profile-input"
                      value={form.mobile}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="profile-form-btns">
                    <button type="submit" className="profile-btn profile-btn--primary">Save Changes</button>
                    <button
                      type="button"
                      className="profile-btn profile-btn--outline"
                      onClick={() => setEditing(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="profile-details">
                  <div className="profile-detail-row">
                    <span className="profile-detail-label">👤 Full Name</span>
                    <span className="profile-detail-value">{user.name}</span>
                  </div>
                  <div className="profile-detail-row">
                    <span className="profile-detail-label">📧 Email</span>
                    <span className="profile-detail-value">{user.email}</span>
                  </div>
                  <div className="profile-detail-row">
                    <span className="profile-detail-label">📍 Address</span>
                    <span className="profile-detail-value">{user.address || '—'}</span>
                  </div>
                  <div className="profile-detail-row">
                    <span className="profile-detail-label">📞 Mobile</span>
                    <span className="profile-detail-value">{user.mobile || '—'}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Links */}
            <div className="profile-section">
              <h3>Quick Actions</h3>
              <div className="profile-quick-links">
                <Link to="/products" className="profile-quick-link">
                  <span>🌿</span>
                  <span>Browse Products</span>
                </Link>
                <Link to="/cart" className="profile-quick-link">
                  <span>🛒</span>
                  <span>My Cart</span>
                </Link>
                <Link to="/transactions" className="profile-quick-link">
                  <span>📋</span>
                  <span>Order History</span>
                </Link>
                <Link to="/checkout" className="profile-quick-link">
                  <span>💳</span>
                  <span>Checkout</span>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Profile
// src/pages/Register/Register.jsx
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import Header from '../../components/Header/Header.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import './Register.css'

function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    address: '',
    mobile: '',
  })

  const [errors, setErrors] = useState({})

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  function validate() {
    const newErrors = {}

    if (!form.email) {
      newErrors.email = 'Email is required.'
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = 'Enter a valid email address.'
    }

    if (!form.password) {
      newErrors.password = 'Password is required.'
    } else if (form.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters.'
    }

    if (!form.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password.'
    } else if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match.'
    }

    if (!form.name) newErrors.name = 'Complete name is required.'
    if (!form.address) newErrors.address = 'Address is required.'
    if (!form.mobile) newErrors.mobile = 'Mobile number is required.'

    return newErrors
  }

  function handleSubmit(e) {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    register(form)
    navigate('/')
  }

  return (
    <div className="register">
      <Header />

      <main className="register__main">
        <div className="register__card">
          <div className="register__avatar">🥥</div>
          <h2 className="register__title">Create Account</h2>
          <p className="register__subtitle">Register for CocoFiber Philippines</p>

          <form className="register__form" onSubmit={handleSubmit}>

            <div className="register__field">
              <label className="register__label">Email Address *</label>
              <input
                type="email"
                name="email"
                className={`register__input ${errors.email ? 'register__input--error' : ''}`}
                placeholder="your@email.com"
                value={form.email}
                onChange={handleChange}
              />
              {errors.email && <span className="register__error">{errors.email}</span>}
            </div>

            <div className="register__field">
              <label className="register__label">Password *</label>
              <input
                type="password"
                name="password"
                className={`register__input ${errors.password ? 'register__input--error' : ''}`}
                placeholder="At least 6 characters"
                value={form.password}
                onChange={handleChange}
              />
              {errors.password && <span className="register__error">{errors.password}</span>}
            </div>

            <div className="register__field">
              <label className="register__label">Confirm Password *</label>
              <input
                type="password"
                name="confirmPassword"
                className={`register__input ${errors.confirmPassword ? 'register__input--error' : ''}`}
                placeholder="Re-enter password"
                value={form.confirmPassword}
                onChange={handleChange}
              />
              {errors.confirmPassword && <span className="register__error">{errors.confirmPassword}</span>}
            </div>

            <div className="register__field">
              <label className="register__label">Complete Name *</label>
              <input
                type="text"
                name="name"
                className={`register__input ${errors.name ? 'register__input--error' : ''}`}
                placeholder="Juan Dela Cruz"
                value={form.name}
                onChange={handleChange}
              />
              {errors.name && <span className="register__error">{errors.name}</span>}
            </div>

            <div className="register__field">
              <label className="register__label">Address *</label>
              <input
                type="text"
                name="address"
                className={`register__input ${errors.address ? 'register__input--error' : ''}`}
                placeholder="Complete address"
                value={form.address}
                onChange={handleChange}
              />
              {errors.address && <span className="register__error">{errors.address}</span>}
            </div>

            <div className="register__field">
              <label className="register__label">Mobile Number *</label>
              <input
                type="tel"
                name="mobile"
                className={`register__input ${errors.mobile ? 'register__input--error' : ''}`}
                placeholder="+63 912 345 6789"
                value={form.mobile}
                onChange={handleChange}
              />
              {errors.mobile && <span className="register__error">{errors.mobile}</span>}
            </div>

            <button type="submit" className="register__btn">Create Account</button>
          </form>

          <p className="register__switch">
            Already have an account?{' '}
            <Link to="/login" className="register__link">Login here</Link>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Register
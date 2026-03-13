
// Optional changes:
// 1. Maybe add more visuals like images to better direct the audience
// Especially the success icon when order is competed

// 2. expand the width of the order checkout (left & right) summary, too small 

import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Header from '../../components/Header/Header.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import { useCart } from '../../context/CartContext.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import './Checkout.css'

function Checkout() {
  const { cartItems, subtotal, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [delivery, setDelivery] = useState('delivery')
  const [payment, setPayment] = useState('gcash')
  const [address, setAddress] = useState(user?.address || '')
  const [name, setName] = useState(user?.name || '')
  const [mobile, setMobile] = useState(user?.mobile || '')
  const [orderPlaced, setOrderPlaced] = useState(false)

  const shipping = delivery === 'delivery' ? (subtotal >= 2000 ? 0 : 150) : 0
  const total = subtotal + shipping

  function handlePlaceOrder(e) {
    e.preventDefault()
    clearCart()
    setOrderPlaced(true)
  }

  if (orderPlaced) {
    return (
      <div className="checkout">
        <Header />
        <main className="container checkout-success">
          <div className="checkout-success-card">
            <div className="checkout-success-icon">✅</div>
            <h2>Order Placed Successfully!</h2>
            <p>Thank you for your purchase. Your order has been confirmed.</p>
            <p className="checkout-success-ref">Order Reference: <strong>#CF-{Math.floor(Math.random() * 90000) + 10000}</strong></p>
            <div className="checkout-success-btns">
              <Link to="/transactions" className="checkout-btn checkout-btn--primary">View Orders</Link>
              <Link to="/" className="checkout-btn checkout-btn--outline">Back to Home</Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (cartItems.length === 0) {
    return (
      <div className="checkout">
        <Header />
        <main className="container checkout-empty">
          <h2>Your cart is empty</h2>
          <Link to="/products" className="checkout-btn checkout-btn--primary">Shop Now</Link>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="checkout">
      <Header />

      <div className="checkout-banner">
        <div className="container">
          <h1 className='checkout-text'>Checkout</h1>
        </div>
      </div>

      <main className="container checkout-main">
        <form className="checkout-form" onSubmit={handlePlaceOrder}>

          {/* Left Column */}
          <div className="checkout-left">

            {/* Delivery Info */}
            <div className="checkout-card">
              <h3 className="checkout-card-title">Delivery Information</h3>

              <div className="checkout-field">
                <label className="checkout-label">Full Name</label>
                <input
                  type="text"
                  className="checkout-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Juan Dela Cruz"
                />
              </div>

              <div className="checkout-field">
                <label className="checkout-label">Mobile Number</label>
                <input
                  type="tel"
                  className="checkout-input"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  required
                  placeholder="+63 912 345 6789"
                />
              </div>

              <div className="checkout-field">
                <label className="checkout-label">Delivery Address</label>
                <input
                  type="text"
                  className="checkout-input"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                  placeholder="Complete address"
                  disabled={delivery === 'pickup'}
                />
              </div>
            </div>

            {/* Delivery Method */}
            <div className="checkout-card">
              <h3 className="checkout-card-title">Delivery Method</h3>
              <div className="checkout-options">
                <label className={`checkout-option ${delivery === 'delivery' ? 'checkout-option--active' : ''}`}>
                  <input
                    type="radio"
                    name="delivery"
                    value="delivery"
                    checked={delivery === 'delivery'}
                    onChange={() => setDelivery('delivery')}
                  />
                  <div>
                    <strong>Home Delivery</strong>
                    <p>Delivered to your address (2-5 business days)</p>
                  </div>
                  <span className="checkout-option-price">+₱{subtotal >= 2000 ? '0 (Free!)' : '150'}</span>
                </label>

                <label className={`checkout-option ${delivery === 'pickup' ? 'checkout-option--active' : ''}`}>
                  <input
                    type="radio"
                    name="delivery"
                    value="pickup"
                    checked={delivery === 'pickup'}
                    onChange={() => setDelivery('pickup')}
                  />
                  <div>
                    <strong>Store Pickup</strong>
                    <p>Pick up at Manila warehouse</p>
                  </div>
                  <span className="checkout-option-price">Free</span>
                </label>
              </div>
            </div>

            {/* Payment Method */}
            <div className="checkout-card">
              <h3 className="checkout-card-title">Payment Method</h3>
              <div className="checkout-options">
                <label className={`checkout-option ${payment === 'gcash' ? 'checkout-option--active' : ''}`}>
                  <input type="radio" name="payment" value="gcash" checked={payment === 'gcash'} onChange={() => setPayment('gcash')} />
                  <div><strong>GCash</strong><p>Pay via GCash mobile wallet</p></div>
                </label>
                <label className={`checkout-option ${payment === 'cod' ? 'checkout-option--active' : ''}`}>
                  <input type="radio" name="payment" value="cod" checked={payment === 'cod'} onChange={() => setPayment('cod')} />
                  <div><strong>Cash on Delivery</strong><p>Pay when you receive your order</p></div>
                </label>
                <label className={`checkout-option ${payment === 'bank' ? 'checkout-option--active' : ''}`}>
                  <input type="radio" name="payment" value="bank" checked={payment === 'bank'} onChange={() => setPayment('bank')} />
                  <div><strong>Bank Transfer</strong><p>Transfer to our BPI account</p></div>
                </label>
                <label className={`checkout-option ${payment === 'card' ? 'checkout-option--active' : ''}`}>
                  <input type="radio" name="payment" value="card" checked={payment === 'card'} onChange={() => setPayment('card')} />
                  <div><strong>Credit / Debit Card</strong><p>Visa, Mastercard accepted</p></div>
                </label>
              </div>
            </div>

          </div>

          {/* Right Column - Order Summary */}
          <div className="checkout-right">
            <div className="checkout-summary">
              <h3 className="checkout-summary-title">Order Summary</h3>

              <div className="checkout-summary-items">
                {cartItems.map(item => (
                  <div key={item.id} className="checkout-summary-item">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="checkout-item-img"
                      onError={(e) => { e.target.src = 'https://placehold.co/50x50/8B4513/white?text=Coir' }}
                    />
                    <div className="checkout-item-info">
                      <p className="checkout-item-name">{item.name}</p>
                      <p className="checkout-item-qty">Qty: {item.quantity}</p>
                    </div>
                    <p className="checkout-item-price">₱{(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                ))}
              </div>

              <div className="checkout-summary-divider" />

              <div className="checkout-summary-row">
                <span>Subtotal</span>
                <span>₱{subtotal.toLocaleString()}</span>
              </div>
              <div className="checkout-summary-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'FREE' : `₱${shipping}`}</span>
              </div>
              <div className="checkout-summary-row checkout-summary-row--total">
                <span>Total</span>
                <span>₱{total.toLocaleString()}</span>
              </div>

              <button type="submit" className="checkout-place-btn">
                Place Order
              </button>
            </div>
          </div>

        </form>
      </main>

      <Footer />
    </div>
  )
}

export default Checkout
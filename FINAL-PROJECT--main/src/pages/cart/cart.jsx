// Optionals
// 1. expand the width of the order checkout (left & right), too small 

import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Header from '../../components/Header/Header.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import CartItem from '../../components/cart_Item/Cart_Item.jsx'
import { useCart } from '../../context/CartContext.jsx'
import './Cart.css'

const SHIPPING = 67
const FREE_SHIPPING_THRESHOLD = 2000

function Cart() {
  const { 
    cartItems, 
    subtotal, 
    clearCart 
  } = useCart()

  const navigate = useNavigate()

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING
  const total = subtotal + shipping
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal

  return (
    <div className="cart">
      <Header />

      <main className="container">
        <h1 className="cart-title">Shopping Cart</h1>

        { cartItems.length === 0 ? 
        (
          <div className="cart-empty">
            <div className="cart-empty-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Add some products to get started!</p>
            <Link to="/products" className="cart-empty-btn">Browse Products</Link>
          </div>
        ) : (
          <div className="cart-content">
            
            {/* Items */}
            <div className="cart-items">
              <div className="cart-items-header">
                <span> 
                  {cartItems.length + ' '} 
                  item{cartItems.length !== 1 ? 's' : ''}
                </span>
                
                <button className="cart-clear-btn" onClick={clearCart}> Clear Cart </button>
              </div>

              { cartItems.map (item => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>

            {/* Summary */}
            <div className="cart-summary">
              <h3 className="cart-summary-title"> Order Summary </h3>

              <div className="cart-summary-row">
                <span>Subtotal</span>
                <span>₱ {subtotal.toLocaleString()}</span>
              </div>

              <div className="cart-summary-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'FREE' : `₱ ${shipping}`}</span>
              </div>

              <div className="cart-summary-divider" />

              <div className="cart-summary-row cart-summary-row--total">
                <span>Total</span>
                <span>₱ {total.toLocaleString()}</span>
              </div>

              <button
                className="cart-checkout-btn"
                onClick={() => navigate('/checkout')}
              >
                Proceed to Checkout
              </button>

              <Link to="/products" className="cart-continue-link">Continue Shopping</Link>

              {shipping > 0 && (
                <div className="cart-free-shipping">
                  <strong>Free shipping</strong> on orders over ₱ 2,000!
                  <br />
                  Add ₱ {remaining.toLocaleString()} more to qualify.
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default Cart
import React from 'react'
import { useCart } from '../../context/CartContext.jsx'
import './Cart_Item.css'

function CartItem({ item }) {
  const { removeFromCart, updateQuantity } = useCart()

  return (
    <div className="cart-item">
      <img
        src={item.image}
        alt={item.name}
        className="cart-item-image"
        onError={(e) => { e.target.src = 'https://placehold.co/80x80/8B4513/white?text=Coir' }}
      />

      <div className="cart-item-info">
        <h4 className="cart-item-name">{item.name}</h4>
        <p className="cart-item-category">{item.category}</p>
        <p className="cart-item-price">₱ {item.price.toLocaleString()}</p>
      </div>

      <div className="cart-item-qty">
        <button
          className="cart-item-qty-btn"
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
        >
          −
        </button>
        <span className="cart-item-qty-num">{item.quantity}</span>
        <button
          className="cart-item-qty-btn"
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
        >
          +
        </button>
      </div>

      <div className="cart-item-subtotal">
        ₱ {(item.price * item.quantity).toLocaleString()}
      </div>

      <button
        className="cart-item-remove"
        onClick={() => removeFromCart(item.id)}
        aria-label="Remove item"
      >
        🗑️
      </button>
    </div>
  )
}

export default CartItem
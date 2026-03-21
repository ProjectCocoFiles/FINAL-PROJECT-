import React from 'react'
import { useCart } from '../../context/CartContext.jsx'
import './Product_Card.css'

function ProductCard({ product }) {
  const { addToCart } = useCart()

  function formatPrice(price) {
    return '₱' + price.toLocaleString()
  }

  function getBadgeClass(badge) {
    if (!badge) return ''
    const map = {
      'New': 'badge--new',
      'Trending': 'badge--trending',
      'Best Seller': 'badge--bestseller',
    }
    return map[badge] || ''
  }

  return (
    <div className="product-card">
      <div className="product-card-image-wrap">
        <img
          src={product.image}
          alt={product.name}
          className="product-card-image"
          onError={(e) => { e.target.src = 'https://placehold.co/400x280/8B4513/white?text=CocoFiber' }}
        />
        {product.badge && (
          <span className={`product-card-badge ${getBadgeClass(product.badge)}`}>
            {product.badge}
          </span>
        )}
      </div>

      <div className="product-card-body">
        <p className="product-card-category">{product.category}</p>
        <h3 className="product-card-name">{product.name}</h3>
        <p className="product-card-desc">{product.description}</p>

        <div className="product-card-footer">
          <div className="product-card-meta">
            <span className="product-card-price">{formatPrice(product.price)}</span>
            <span className="product-card-stock">{product.stock} in stock</span>
          </div>
          
          <button
            className="product-card-btn"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
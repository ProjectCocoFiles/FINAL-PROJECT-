// Optional
// 1. Change the product categories to a component (same with home)
// 2. Make the brown banner with "Featured Products" a component, 
// it repeats along side: profile, products & transact hist 
// 3. Also fixes on banner spacing as well

import React from 'react'
import { Link } from 'react-router-dom'
import Header from '../../components/Header/Header.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import ProductCard from '../../components/product_Card/Product_Card.jsx'
import products from '../../data/products.js'
import './Storefront.css'

function Storefront() {
  const newArrivals = products.filter(p => p.badge === 'New')
  const trending = products.filter(p => p.badge === 'Trending')
  const bestSellers = products.filter(p => p.badge === 'Best Seller')

  return (
    <div className="storefront">
      <Header />

      {/* Banner */}
      <div className="storefront-banner">
        <div className="container">
          <h1 className="storefront-banner-title">Featured Products</h1>
          <p className="storefront-banner-sub">Discover our handpicked selection of premium coconut coir products</p>
        </div>
      </div>

      <main className="storefront-main container">

        {/* New Arrivals */}
        {newArrivals.length > 0 && (
          <section className="storefront-section">
            <h2 className="storefront-section-title">New Arrivals</h2>
            <div className="storefront-grid">
              {newArrivals.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

        {/* Trending */}
        {trending.length > 0 && (
          <section className="storefront-section">
            <h2 className="storefront-section-title">Trending Now</h2>
            <div className="storefront-grid">
              {trending.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

        {/* Best Sellers */}
        {bestSellers.length > 0 && (
          <section className="storefront-section">
            <h2 className="storefront-section-title">Best Sellers</h2>
            <div className="storefront-grid">
              {bestSellers.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

        {/* Product Categories */}
        <section className="storefront-section">
          <h2 className="storefront-section-title">Product Categories</h2>
          <div className="storefront-cat-grid">
            <div className="storefront-cat-card storefront-cat-card--home">
              <div className="storefront-cat-icon">🏠</div>
              <h3>Home & Decor</h3>
              <p>Doormats, mats, brushes, and more</p>
            </div>
            <div className="storefront-cat-card storefront-cat-card--garden">
              <div className="storefront-cat-icon">🌱</div>
              <h3>Gardening & Agriculture</h3>
              <p>Growing medium, ropes, liners</p>
            </div>
            <div className="storefront-cat-card storefront-cat-card--construction">
              <div className="storefront-cat-icon">🏗️</div>
              <h3>Construction</h3>
              <p>Erosion control, geotextiles</p>
            </div>
          </div>
        </section>

      </main>

      {/* CTA */}
      <div className="storefront-cta">
        <div className="container storefront-cta-inner">
          <h2 className='category-text'>Looking for more?</h2>
          <p className='category-text'>Browse our complete collection of eco-friendly products</p>
          <Link to="/products" className="storefront-cta-btn">View all products</Link>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default Storefront
// Optionals
// 1. Change the product categories to a component (same with storefronts)
// 2. Turn CTA banner to a component (same with storefront CTA banner)
// Also fix the spacing of CTA banner elements

// 3. Change logos (i.e. 🌱) to images
// 4. Change the hero image


import React from 'react'
import { Link } from 'react-router-dom'
import Header from '../../components/Header/Header.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import './Home.css'

function Home() {
  return (
    <div className="home">
      <Header />

      {/* Hero Section */}
      <section className="home-hero">
        <div className="container home-hero-inner">
          <div className="home-hero-content">
            <span className="home-hero-tag">100% Natural & Sustainable</span>
            <h1 className="home-hero-title">Sustainable Coconut Coir Products</h1>
            <p className="home-hero-desc">
              Discover eco-friendly solutions for your home, garden, and construction needs.
              Made from 100% natural coconut fiber in the Philippines.
            </p>
            <div className="home-hero-btns">
              <Link to="/storefront" className="btn btn--primary btn--lg">Shop Now</Link>
              <Link to="/products" className="btn btn--outline btn--lg">View All Products</Link>
            </div>
          </div>
          <div className="home-hero-image">
            <img
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80"
              alt="Coconut coir products"
              onError={(e) => { e.target.src = 'https://placehold.co/600x400/8B4513/white?text=CocoFiber' }}
            />
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="home-why">
        <div className="container">
          <h2 className="home-section-title">Why Choose CocoFiber?</h2>
          <div className="home-features-grid">
            <div className="home-feature-card">
              <div className="home-feature-icon">🌱</div>
              <h3>100% Natural</h3>
              <p>All our products are made from natural coconut fiber, free from harmful chemicals.</p>
            </div>
            <div className="home-feature-card">
              <div className="home-feature-icon">♻️</div>
              <h3>Eco-Friendly</h3>
              <p>Biodegradable and sustainable materials that help protect our environment.</p>
            </div>
            <div className="home-feature-card">
              <div className="home-feature-icon">📈</div>
              <h3>High Quality</h3>
              <p>Durable and long-lasting products suitable for various applications.</p>
            </div>
            <div className="home-feature-card">
              <div className="home-feature-icon">🇵🇭</div>
              <h3>Made in Philippines</h3>
              <p>Supporting local farmers and communities through sustainable coconut farming.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="home-categories">
        <div className="container">
          <h2 className="home-section-title">Shop by Category</h2>
          <div className="home-cat-grid">
            <div className="home-cat-card home-cat-card--home">
              <div className="home-cat-icon">🏠</div>
              <h3>Home & Decor</h3>
              <p>Doormats, mats, brushes, and more</p>
              <Link to="/products" className="home-cat-link">Browse →</Link>
            </div>
            <div className="home-cat-card home-cat-card--garden">
              <div className="home-cat-icon">🌿</div>
              <h3>Gardening & Agriculture</h3>
              <p>Growing medium, ropes, liners</p>
              <Link to="/products" className="home-cat-link">Browse →</Link>
            </div>
            <div className="home-cat-card home-cat-card--construction">
              <div className="home-cat-icon">🏗️</div>
              <h3>Construction</h3>
              <p>Erosion control, geotextiles</p>
              <Link to="/products" className="home-cat-link">Browse →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="home-cta">
        <div className="container home-cta-inner">
          <h2>Ready to Go Green?</h2>
          <p>Start using eco-friendly coconut coir products today!</p>
          <Link to="/storefront" className="btn btn--primary btn--lg">Browse Featured Products</Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Home
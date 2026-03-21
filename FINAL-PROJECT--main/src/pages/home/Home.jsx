// Optionals
// 1. Change the product categories to a component (same with storefronts)
// 2. Turn CTA banner to a component (same with storefront CTA banner)
// Also fix the spacing of CTA banner elements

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
            <h1 className="home-hero-title">Coconut Coir Philippines</h1>
            <p className="home-hero-desc">
              Save the planet one coconut at a time. Discover our eco-friendly Coconut Coir Products.
            </p>
            <div className="home-hero-btns">
              <Link to="/storefront" className="btn btn--primary btn--lg">Shop Now</Link>
              <Link to="/products" className="btn btn--outline btn--lg">Check our Products</Link>
            </div> 
          </div>
          <div className="home-hero-image">
            <img
              src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgCjthW4aC9CiTKV1JlrMhiUQNYmIhRzAnFASQ6Gw_LSWl4kqEeEOvH1nzEipdL5fvWouGZBPc8wIKiMp5O9gOWZYo5byF5jL2tl8ZMjRrNjw_xNx0Dq2VyBz0zo3Hu97RwO6LlozOCtfQ/s1600/D0C1D8C0-D6C2-410F-AB09-1E975DA90D2D.jpeg"
              alt="Coconut coir products"
              onError={(e) => { e.target.src = 'https://placehold.co/600x400/8B4513/white?text=CocoFiber' }}
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Home
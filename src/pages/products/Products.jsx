// Optional
// 1. Add an product page/product desccription when clicking add to cart 
// which shows complete info

// 2. expand the width paticularly the search/filters and product grids

// 3. improve filter drop down design

// 4. Make the brown banner with "All products" a component, 
// it repeats along side: storefront, profile & transact hist 

import React, { useState } from 'react'
import Header from '../../components/Header/Header.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import ProductCard from '../../components/product_Card/Product_Card.jsx'
import products from '../../data/products.js'
import './Products.css'

const categories = ['All Categories', 'Home & Decor', 'Gardening & Agriculture', 'Construction']
const sortOptions = ['Name (A-Z)', 'Name (Z-A)', 'Price: Low to High', 'Price: High to Low']

function Products() {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All Categories')
  const [sortBy, setSortBy] = useState('Name (A-Z)')

  let filtered = [...products]

  if (search.trim()) {
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase())
    )
  }

  if (selectedCategory !== 'All Categories') {
    filtered = filtered.filter(p => p.category === selectedCategory)
  }

  if (sortBy === 'Name (A-Z)') filtered.sort((a, b) => a.name.localeCompare(b.name))
  if (sortBy === 'Name (Z-A)') filtered.sort((a, b) => b.name.localeCompare(a.name))
  if (sortBy === 'Price: Low to High') filtered.sort((a, b) => a.price - b.price)
  if (sortBy === 'Price: High to Low') filtered.sort((a, b) => b.price - a.price)

  return (
    <div className="products-page">
      <Header />

      {/* Banner */}
      <div className="products-page-banner">
        <div className="container">
          <h1>All Products</h1>
          <p>Browse our complete collection of coconut coir products</p>
        </div>
      </div>

      <main className="container products-page-main">

        {/* Filters */}
        <div className="products-page-filters">
          <input
            type="text"
            className="products-page-search"
            placeholder="🔍 Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="products-page-select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <select
            className="products-page-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            {sortOptions.map(opt => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>

        <p className="products-page-count">
          Showing {filtered.length} of {products.length} products
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="products-page-grid">
            {filtered.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="products-page-empty">
            <p>🌿 No products found. Try a different search or category.</p>
          </div>
        )}

      </main>

      <Footer />
    </div>
  )
}

export default Products
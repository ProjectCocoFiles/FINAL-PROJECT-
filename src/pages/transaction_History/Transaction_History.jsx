// Optional
//
// 1. Make the brown banner with "Transaction History" a component, 
// it repeats along side: storefront, products & profile

import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../../components/Header/Header.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import './Transaction_History.css'

// Sample transaction data
const sampleTransactions = [
  {
    id: 'CF-10234',
    date: 'March 5, 2026',
    status: 'Delivered',
    payment: 'GCash',
    delivery: 'Home Delivery',
    items: [
      { name: 'Premium Coir Fiber Mat', qty: 2, price: 899 },
      { name: 'Natural Fiber Doormat', qty: 1, price: 699 },
    ],
    total: 2647,
  },
  {
    id: 'CF-10198',
    date: 'February 20, 2026',
    status: 'Delivered',
    payment: 'Cash on Delivery',
    delivery: 'Home Delivery',
    items: [
      { name: 'Coir Growing Medium (5kg)', qty: 3, price: 549 },
    ],
    total: 1797,
  },
  {
    id: 'CF-10155',
    date: 'February 8, 2026',
    status: 'Cancelled',
    payment: 'Bank Transfer',
    delivery: 'Store Pickup',
    items: [
      { name: 'Erosion Control Coir Mat', qty: 1, price: 2499 },
    ],
    total: 2499,
  },
  {
    id: 'CF-10112',
    date: 'January 25, 2026',
    status: 'Delivered',
    payment: 'GCash',
    delivery: 'Home Delivery',
    items: [
      { name: 'Coconut Fiber Rope (50m)', qty: 1, price: 1299 },
      { name: 'Coir Twine Bundle', qty: 2, price: 349 },
    ],
    total: 2147,
  },
]

function statusClass(status) {
  const map = {
    'Delivered': 'txn-status--delivered',
    'Pending': 'txn-status--pending',
    'Processing': 'txn-status--processing',
    'Cancelled': 'txn-status--cancelled',
  }
  return map[status] || ''
}

function TransactionHistory() {
  const { user } = useAuth()
  const [expanded, setExpanded] = useState(null)

  if (!user) {
    return (
      <div className="txn">
        <Header />
        <main className="container txn-login-prompt">
          <div className="txn-login-card">
            <div className="txn-login-icon">🔒</div>
            <h2>Login Required</h2>
            <p>Please login to view your transaction history.</p>
            <Link to="/login" className="txn-login-btn">Login</Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="txn">
      <Header />

      <div className="txn-banner">
        <div className="container">
          <h1>Transaction History</h1>
          <p>View all your past orders</p>
        </div>
      </div>

      <main className="container txn-main">

        {sampleTransactions.length === 0 ? (
          <div className="txn-empty">
            <p>📋 No transactions yet. Start shopping!</p>
            <Link to="/products" className="txn-empty-btn">Browse Products</Link>
          </div>
        ) : (
          <div className="txn-list">
            {sampleTransactions.map(txn => (
              <div key={txn.id} className="txn-card">
                <div className="txn-card-header">
                  <div className="txn-card-meta">
                    <span className="txn-order-id">Order #{txn.id}</span>
                    <span className="txn-date">{txn.date}</span>
                  </div>
                  <div className="txn-card-right">
                    <span className={`txn-status ${statusClass(txn.status)}`}>{txn.status}</span>
                    <button
                      className="txn-toggle"
                      onClick={() => setExpanded(expanded === txn.id ? null : txn.id)}
                    >
                      {expanded === txn.id ? '▲ Hide' : '▼ Details'}
                    </button>
                  </div>
                </div>

                <div className="txn-card-summary">
                  <span>📦 {txn.items.length} item{txn.items.length !== 1 ? 's' : ''}</span>
                  <span>💳 {txn.payment}</span>
                  <span>🚚 {txn.delivery}</span>
                  <span className="txn-total">Total: ₱{txn.total.toLocaleString()}</span>
                </div>

                {expanded === txn.id && (
                  <div className="txn-card-details">
                    <h4>Items Ordered</h4>
                    <div className="txn-items">
                      {txn.items.map((item, i) => (
                        <div key={i} className="txn-item">
                          <span className="txn-item-name">{item.name}</span>
                          <span className="txn-item-qty">x{item.qty}</span>
                          <span className="txn-item-price">₱{(item.price * item.qty).toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                    <div className="txn-items-total">
                      <strong>Total Paid: ₱{txn.total.toLocaleString()}</strong>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default TransactionHistory
// File to be modified
// 1. src/assets (for products.js imgs)
// 2. src/components 
// 3. src/data (For pre defined datas)
// 4. src/pages < alot here

// Important 
// 1. Add more products data (at least 20 in total)
// 2. Remove all comments from all files once finalized

// Optional
// 1. Change all icons to image (put the images to src/assets)
// 2. Change the upper banners and CTA banner in some files 
// (i made comments on the files which should be changed) 
// 

import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'

import Home from './pages/home/Home.jsx'
import Login from './pages/login/Login.jsx'
import Register from './pages/register/Register.jsx'
import Storefront from './pages/storefront/Storefront.jsx'
import Products from './pages/products/Products.jsx'
import Cart from './pages/cart/cart.jsx'
import Checkout from './pages/checkout/Checkout.jsx'
import TransactionHistory from './pages/transaction_History/Transaction_History.jsx'
import Profile from './pages/profile/Profile.jsx'

import './App.css'

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter basename="/FINAL-PROJECT-">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/storefront" element={<Storefront />} />
            <Route path="/products" element={<Products />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/transactions" element={<TransactionHistory />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  )
}

export default App

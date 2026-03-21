import React, { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  function login(email, password) {
    // Simulate login - no real authentication needed
    setUser({
      email,
      name: 'Six Seven Nine',
      address: '123 Bukonut Street, Manila, Philippines',
      mobile: '+63 912 345 6789',
      avatar: null,
    })
    return true
  }

  function register(data) {
    // Simulate registration
    setUser({
      email: data.email,
      name: data.name,
      address: data.address,
      mobile: data.mobile,
      avatar: null,
    })
    return true
  }

  function logout() {
    setUser(null)
  }

  function updateProfile(data) {
    setUser(prev => ({ ...prev, ...data }))
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}

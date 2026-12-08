import React, {useState, useEffect} from 'react'
import {useQuery} from '@tanstack/react-query'

import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Home from './pages/Home/Home'
import Register from './pages/Register'
import About from './pages/About'
import Contact from './pages/Home/Contact'
import Cart from './pages/Cart'
import AuthRedirect from './AuthRedirect'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import Profile from './pages/Profile'
import Category from './pages/Products/Category/Category'
import Products from './pages/Products/Products'

const App = () => {
  const [user, setuser] = useState(null)
  const getUser = () => {
    const user = localStorage.getItem('user')
    if(user){
      setuser(JSON.parse(user))
      }
  }
  useEffect(() => {
    getUser()
  },[])

  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<About/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/cart" element={<Cart/>} />
        <Route path="/profile/:id" element={<Profile/>} />
        <Route path="/auth-success" element={<AuthRedirect />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/products/category/:category" element={<Category />} />
        <Route path="/products" element={<Products />} />
      </Routes>
    </div>
  )
}

export default App
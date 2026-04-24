import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import './App.css'

import UserLayout from './Layouts/UserLayout'
import AdminLayout from './Layouts/AdminLayout'


//user pages
import About from './pages/About'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Login from './pages/Login'
import Footer from './components/Footer'
import Register from './pages/Register'

// ✅ import admin dashboard
import AdminDashboard from './admin/AdminDashboard'
import Dashboard from './admin/Dashboard'
import Users from './admin/Users'
import Product from './admin/Product'
import AddProduct from './admin/Addproduct'
import Order from './admin/Oders'
import Setting from './admin/Setting'


const App = () => {
  return (
      
      <Routes>
       <Route path="/" element={<UserLayout />}>
        <Route index element={<Home />} />
       
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
       </Route> 
       

        {/* ✅ admin dashboard */}

    <Route path="/admin" element={<AdminLayout />}>
     <Route index element={<Dashboard />} />

  <Route path="dashboard" element={<Dashboard />} />
  <Route path="users" element={<Users />} />
  <Route path="products" element={<Product />} />
  <Route path="addproduct" element={<AddProduct />} />
  <Route path="orders" element={<Order />} />
  <Route path="settings" element={<Setting />} />
</Route>
    


      </Routes>

      
    
  )
}

export default App
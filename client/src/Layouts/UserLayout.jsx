import React from 'react'
import '../index.css'

import Header from '../components/Header'
import Footer from '../components/Footer'

import { Outlet } from 'react-router-dom'

const UserLayout = () => {
  return (
    <div>
        <Header />
        <div className="user-content">
            <Outlet />
        </div>
        <Footer />
      
    </div>
  )
}

export default UserLayout

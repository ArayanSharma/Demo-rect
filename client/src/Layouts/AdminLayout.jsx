import React from 'react'
import AdminSidebar from '../components/AdminSidebar'
import '../index.css'
import { Outlet } from 'react-router-dom'

const AdminLayout = () => {
  return (
    <div>
        <AdminSidebar />
        <div className="admin-content">
            <Outlet />
        </div>
        
    </div>
  )
}

export default AdminLayout

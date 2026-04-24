import React from 'react'
import AdminSidebar from '../components/AdminSidebar'

const AdminDashboard = () => {
  return (
    <div className="admin-container">
      
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <div className="admin-content">
        <h1>Admin Dashboard</h1>
        <p>Welcome to admin panel 🚀</p>
      </div>

    </div>
  )
}

export default AdminDashboard
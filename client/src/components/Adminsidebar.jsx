import React from "react";
import { Link } from "react-router-dom";
import "../index.css";

const AdminSidebar = () => {
  return (
    <div className="sidebar">
      <h2 className="logo">Admin Panel</h2>

      <ul>
        <li><Link to="/admin/dashboard">Dashboard</Link></li>
        <li><Link to="/admin/users">Users</Link></li>
        <li><Link to="/admin/products">Products</Link></li>
        <li><Link to="/admin/orders">Orders</Link></li>
        <li><Link to="/admin/settings">Settings</Link></li>
        <li>  <Link to="/login" className="logout">
            Logout
          </Link>
        </li>
      </ul>
      
    </div>
  );
};

export default AdminSidebar;
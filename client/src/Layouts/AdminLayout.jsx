import React from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";

const AdminLayout = () => {
  return (
    <div>
      <h1>Admin Panel</h1>

      {/* 👇 THIS IS REQUIRED */}
      <Outlet />  
      <AdminSidebar />
    </div>
  );
};

export default AdminLayout; 
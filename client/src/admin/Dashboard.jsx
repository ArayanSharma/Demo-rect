import React from "react";
import "../styles/Dashboard.css";

const Dashboard = (props) => {
  return (
    <center>
    <div className="dashboard">
      <div className="card">
        <h1>Admin Dashboard</h1>
        <p>
          Welcome to the admin dashboard. Here you can manage your application.
        </p>
      </div>

      <div className="card">
        <img
          src="https://media.giphy.com/media/3o7aD2saalBwwftBIY/giphy.gif"
          alt="Admin Dashboard"
        />
        <h2>Manage Your Application</h2>
        <p>
          Use the navigation menu to access different sections of the dashboard
          and manage your application effectively.
        </p>
      </div>
    </div>
    </center>
  );
};


export default Dashboard;
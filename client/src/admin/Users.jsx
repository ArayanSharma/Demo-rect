import React from 'react'
import "../styles/User.css";

const Users = () => {
  return (
    <div>
        <h1> Users </h1>

        <table>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>John Doe</td>
                    <td>john.doe@example.com</td>
                    <td>Admin</td>
                </tr>
            </tbody>
        </table>
    </div>
  )
}

export default Users

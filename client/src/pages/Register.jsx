import React from 'react'
import { useState } from 'react'

const Register = () => {
    const [registerInfo, setRegisterInfo] = useState({
        username:"",
        email:"",
        password:""
    })
    const handleChange = (e) => {
        setRegisterInfo({
            ...registerInfo,
            [e.target.name]: e.target.value
        })
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        alert(JSON.stringify(registerInfo))
        setRegisterInfo({ username: "", email: "", password: "" })
    }   
  return (
    <div>
      <h1>Register</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Username:
        </label>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={registerInfo.username}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={registerInfo.email}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={registerInfo.password}
          onChange={handleChange}
        />
        <button type="submit">Register</button>
      </form>
    </div>
  )
}

export default Register

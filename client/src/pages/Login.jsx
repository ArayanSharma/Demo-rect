import React from 'react'
import { Link } from 'react-router-dom'
import { useState } from 'react'

const Login = () => {
  const [loginInfo, setLoginInfo] = useState({
    username:"",
    password:""
  })

  const handleChange = (e) => {
    setLoginInfo({
      ...loginInfo,
      [e.target.name]: e.target.value
    })
  }
  const handleSubmit = (e) => {
    e.preventDefault()
    alert(JSON.stringify(loginInfo))
      setLoginInfo({ username: "", password: "" })
  }

  return (
    <div>

      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Username:
          <input type="text" name="username" value={loginInfo.username} onChange={handleChange} />
        </label>
        <label>
          Password:
          <input type="password" name="password" value={loginInfo.password} onChange={handleChange} />
        </label>
        <button type="submit">Login</button>
      </form>
    <Link to ="/Register">Don't have an account? Register here.</Link>
    </div>
  )
}

export default Login

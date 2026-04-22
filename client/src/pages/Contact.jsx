import React from 'react'
import { useState } from 'react'

const Contact = () => {
    const [contactInfo, setContactInfo] = useState({
        name:"",
        email:"",
        message:""
    })

    const handleChange = (e) => {
        setContactInfo({
            ...contactInfo,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        alert(JSON.stringify(contactInfo))
        
         setContactInfo({ name: "", email: "", message: "" })
    }
    

  return (
    <div>
        <h1>Contact Us</h1>
        <form onSubmit={handleSubmit}>
            <label>
                Name:
                <input
                    type="text"
                    name="name"
                    value={contactInfo.name}
                    onChange={handleChange}
                />
            </label>
            <label>
                Email:
                <input
                    type="email"
                    name="email"
                    value={contactInfo.email}
                    onChange={handleChange}
                />
            </label>
            <label>
                Message:
                <textarea
                    name="message"
                    value={contactInfo.message}
                    onChange={handleChange}
                />
            </label>
            
            <button type="submit">Submit</button>
        </form>

      
    </div>
  )
}

export default Contact

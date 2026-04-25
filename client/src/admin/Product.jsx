import React, { useState } from 'react'
import '../styles/Aproduct.css'

const Product = () => {
  const [products, setproducts] = useState({
    name: "",
    description: "",
    price: "",
    image: "null",
    category: ""
  })

  const handleChange = (e) => {
    setproducts({
      ...products,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(products)
      })
      const data = await res.json();
      console.log(data);

      setproducts({
        name: "",
        description: "",
        price: "",
        image: "null",
        category: ""
      })
    } catch (error) {
      console.error("Error:", error);
    }
  }

  return (
    <div className="product-container">
      <h1 className="title">Products</h1>

      <form className="product-form" onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Name" value={products.name} onChange={handleChange} />
        <input type="text" name="description" placeholder="Description" value={products.description} onChange={handleChange} />
        <input type="number" name="price" placeholder="Price" value={products.price} onChange={handleChange} />
        <input type="file" name="image" placeholder="Image UPLOAD" value={products.image} onChange={handleChange} />
        <input type="text" name="category" placeholder="Category" value={products.category} onChange={handleChange} />

        <button type="submit">Add Product</button>
      </form>
    </div>
  )
}

export default Product
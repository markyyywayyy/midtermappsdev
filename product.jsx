import Button from './button.jsx'
import { useState, useEffect } from "react";

export default function Data() {
    const [products, setProducts] = useState([]);

  useEffect(() => {
  fetch("https://dummyjson.com/products")
    .then(res => res.json())
    .then(data => {
      console.log(data.products);   
      setProducts(data.products);         
    });
}, []);


  return (
    <div>
  <h1 style={{border: "3px solid black", borderRadius: "10px", width: "auto", textAlign: "center"}} >Product List</h1>

  <div style={{
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    padding: "20px"
  }}>
    {products.map((display) => (
      <div 
        id={display.id} 
        style={{
          border: "1px solid black",
          borderRadius: "8px",
          padding: "15px",
          width: "200px",
          textAlign: "center",
          background: "#f9f9f9",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
        }}
      >
        <h3>{display.title}</h3>
        <p>Brand: {display.brand}</p>
        <p>Price:${display.price}</p>
        <img 
          src={display.images[0]} 
          style={{ width: "100%", height: "150px", objectFit: "contain" }} 
        />
        <Button title={display.title}/>
      </div>
      
    ))}
  </div>
</div>
  );
}
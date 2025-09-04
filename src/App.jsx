import React, { useState } from "react";
import "./App.css";

// Import all PNG images
import laptopImg from "./assets/laptop.png";
import headphonesImg from "./assets/headphones.png";
import shoesImg from "./assets/shoes.png";
import watchImg from "./assets/watch.png";
import mobileImg from "./assets/mobile.png";
import tabletImg from "./assets/tablet.png"; 

const products = [
  { id: 1, name: "Laptop", price: 20000, rating: 4, image: laptopImg },
  { id: 2, name: "Headphones", price: 300, rating: 3, image: headphonesImg },
  { id: 3, name: "Shoes", price: 500, rating: 5, image: shoesImg },
  { id: 4, name: "Watch", price: 200, rating: 4, image: watchImg },
  { id: 5, name: "Mobile", price: 7000, rating: 5, image: mobileImg },
  { id: 6, name: "Tablet", price: 9000, rating: 4, image: tabletImg },
];

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="App">
      {/* Navbar */}
      <header className="navbar">
        <h1>E-Commerce Store</h1>
        <div className="nav-right">
          {/* Search Bar */}
          <input
            type="text"
            placeholder="Search products..."
            className="search-bar"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {/* Navbar Links */}
          <nav>
            <a href="#">Home</a>
            <a href="#">Products</a>
            <a href="#">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="hero-banner">
        <div className="hero-content">
          <h2>Big Sale! Up to 50% Off</h2>
          <button
            onClick={() =>
              document.querySelector(".products").scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            Shop Now
          </button>
        </div>
      </section>

      {/* Product Grid */}
      <div className="products">
        {products
          .filter((product) =>
            product.name.toLowerCase().includes(searchTerm.toLowerCase())
          )
          .map((product) => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <h2>{product.name}</h2>
              <p>₹{product.price}</p>
              {/* Ratings */}
              <div className="rating">
                {Array.from({ length: 5 }, (_, i) => (
                  <span key={i}>{i < product.rating ? "★" : "☆"}</span>
                ))}
              </div>
              <button>Add to Cart</button>
            </div>
          ))}
      </div>
    </div>
  );
}

export default App;

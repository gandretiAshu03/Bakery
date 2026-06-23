import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Products from "./components/Products";
import Cart from "./components/Cart";

import "./App.css";

function App() {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  return (
    <>
      <Navbar cartCount={cartItems.length} />

      <Hero />

      <Products addToCart={addToCart} />

      <Cart cartItems={cartItems} />
    </>
  );
}

export default App;
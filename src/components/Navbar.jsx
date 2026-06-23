function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <h1>🍰 Sweet Bakery</h1>

      <div className="cart-icon">
        🛒 Cart ({cartCount})
      </div>
    </nav>
  );
}

export default Navbar;
function Cart({ cartItems }) {
  return (
    <section className="cart">
      <h2>Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <p>No items added.</p>
      ) : (
        cartItems.map((item, index) => (
          <div key={index}>
            {item.name} - ₹{item.price}
          </div>
        ))
      )}
    </section>
  );
}

export default Cart;
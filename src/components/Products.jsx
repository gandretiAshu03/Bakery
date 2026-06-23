import cake from "../assets/cake.jpg";
import bread from "../assets/bread.jpg";
import pastry from "../assets/pastry.jpg";

function Products({ addToCart }) {
  const products = [
    {
      id: 1,
      name: "Chocolate Cake",
      price: 500,
      image: cake,
    },
    {
      id: 2,
      name: "Fresh Bread",
      price: 80,
      image: bread,
    },
    {
      id: 3,
      name: "Strawberry Pastry",
      price: 120,
      image: pastry,
    },
  ];

  return (
    <section className="products">
      <h2>Our Products</h2>

      <div className="product-grid">
        {products.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.image} alt={item.name} />

            <h3>{item.name}</h3>

            <p>₹{item.price}</p>

            <button
              onClick={() => addToCart(item)}
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;
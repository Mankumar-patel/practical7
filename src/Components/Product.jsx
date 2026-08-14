import "./Product.css";

function Product({ name, price,category }) {
  return (
    <div className="product-card">
        <p>🛍️ {name}<br></br>
      📂 Category: {category}<br></br>
      💰 Price: ₹{price}</p>
      <button>🛒 Buy Now</button>
      <br></br>
      <br></br>
    </div>
  );
}

export default Product;
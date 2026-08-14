import Product from "./Product";

function ProductList() {
  const products = [
    { id: 1,category: "Electronics", name: "💻 Laptop", price: 50000 },
    { id: 2,category: "Electronics", name: "📱 Mobile", price: 25000 },
    { id: 3,category: "Accessories", name: "🎧 Headphones", price: 2000 },
    { id: 4,category: "Accessories", name: "⌨️ Keyboard", price: 1500 }
  ];

  return (
    <div className="container">
      <h1>🛒 Product List</h1>

      <div className="product-list">
        {products.map((product) => (
          <Product
            key={product.id}
            name={product.name}
            price={product.price}
             category={product.category}
          />
        ))}
      </div>
    </div>
  );
}

export default ProductList;
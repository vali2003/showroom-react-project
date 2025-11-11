import products from "../data/products";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Products() {
  // ✅ Add to cart (save in localStorage)
  const handleAddToCart = (item) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const updatedCart = [...cart, item];
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    alert(`${item.productName} added to cart 🛒`);
  };

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-4 text-center">📱 All Products</h2>

      <div className="row g-4">
        {products.map((item, index) => (
          <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={index}>
            <div className="card h-100 shadow-sm">
              <img
                src={item.productImage}
                alt={item.productName}
                className="card-img-top"
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{item.productName}</h5>
                <p className="card-text text-muted">{item.productCompany}</p>
                <p className="card-text small">{item.productDescription}</p>
                <p className="fw-bold text-primary mt-auto">
                  ₹{item.productPrice.toLocaleString()}
                </p>

                <button
                  className="btn btn-success mt-2"
                  onClick={() => handleAddToCart(item)}
                >
                  Add to Cart 🛒
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

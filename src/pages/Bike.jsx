import { useNavigate } from "react-router-dom";
import { useState } from "react";
import products from "../data/products";

export default function Bike() {
  const navigate = useNavigate();

  // ✅ Filter only bike products
  const bikeProducts = products.filter((p) => p.productId === "bikes");

  // ✅ Price range state
  const [priceRange, setPriceRange] = useState(350000);

  const handleRangeChange = (e) => {
    setPriceRange(Number(e.target.value));
  };

  // ✅ Filter bikes by price
  const filteredBikes = bikeProducts.filter(
    (p) => p.productPrice <= priceRange
  );

  // ✅ Add to cart
  const handleAddToCart = (item) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const updatedCart = [...cart, item];
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    alert(`${item.productName} added to cart 🛒`);
  };

  return (
    <div className="container py-4">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Bike Products</h2>
        <button
          onClick={() => navigate("/manage-products")}
          className="btn btn-primary"
        >
          Manage Products
        </button>
      </div>

      {/* ✅ Price Range Slider */}
      <div className="mb-4">
        <label htmlFor="priceRange" className="form-label fw-semibold">
          Price Range: ₹0 – ₹{priceRange.toLocaleString()}
        </label>{" "}
        &nbsp;&nbsp;&nbsp;
        <input
          type="range"
          className="form-range"
          id="priceRange"
          min="0"
          max="350000"
          step="5000"
          value={priceRange}
          onChange={handleRangeChange}
          style={{
            width: "30%",
            accentColor: "#007bff",
            cursor: "pointer",
            height: "6px",
          }}
        />
      </div>

      {/* ✅ Product Grid */}
      <div className="row g-4">
        {filteredBikes.length > 0 ? (
          filteredBikes.map((item, index) => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={index}>
              <div className="card h-100 shadow-sm">
                <img
                  src={item.productImage}
                  className="card-img-top"
                  alt={item.productName}
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{item.productName}</h5>
                  <p className="card-text text-muted">{item.productCompany}</p>
                  <p className="card-text small text-secondary">
                    {item.productDescription}
                  </p>
                  <h6 className="text-primary fw-bold mt-2">
                    ₹{item.productPrice.toLocaleString()}
                  </h6>

                  <div className="mt-auto d-flex justify-content-between">
                    <button
                      onClick={() => handleAddToCart(item)}
                      className="btn btn-success btn-sm"
                    >
                      Add to Cart
                    </button>
                    <button
                      onClick={() => navigate("/manage-products")}
                      className="btn btn-secondary btn-sm"
                    >
                      Manage
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-muted">
            No bikes found under ₹{priceRange.toLocaleString()}.
          </p>
        )}
      </div>
    </div>
  );
}

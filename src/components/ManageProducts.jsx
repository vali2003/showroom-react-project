import { useEffect, useState } from "react"
export default function ManageProducts() {
  const [cart, setCart] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editData, setEditData] = useState({});
  const [total, setTotal] = useState(0); // 🆕 total amount state

  // ✅ Load cart data
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  // ✅ Update total whenever cart changes
  useEffect(() => {
    const totalAmount = cart.reduce(
      (sum, item) => sum + Number(item.productPrice || 0),
      0
    );
    setTotal(totalAmount);
  }, [cart]);

  // ✅ Delete one product
  const handleDelete = (index) => {
    const updatedCart = cart.filter((_, i) => i !== index);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setCart(updatedCart);
  };

  // ✅ Clear all
  const handleClearAll = () => {
    if (window.confirm("Are you sure you want to clear all products?")) {
      localStorage.removeItem("cart");
      setCart([]);
    }
  };

  // ✅ Edit mode
  const handleEdit = (index) => {
    setEditIndex(index);
    setEditData(cart[index]);
  };

  // ✅ Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditData({ ...editData, [name]: value });
  };

  // ✅ Save edited data
  const handleSave = (index) => {
    const updatedCart = cart.map((item, i) =>
      i === index ? { ...item, ...editData } : item
    );
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setCart(updatedCart);
    setEditIndex(null);
  };

  return (
    <div className="container py-4">
      {/* ✅ Header with total and clear all button */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">🛒 Manage Products</h2>
        {cart.length > 0 && (
          <button className="btn btn-danger" onClick={handleClearAll}>
            Clear All
          </button>
        )}
      </div>

      {/* ✅ Total Amount Display */}
      {cart.length > 0 && (
        <div className="alert alert-info fw-bold fs-5">
          Total Amount: ₹{total.toLocaleString()}
        </div>
      )}

      {/* ✅ Main Content */}
      {cart.length === 0 ? (
        <p className="text-muted">No products in your cart yet.</p>
      ) : (
        <div className="row g-4">
          {cart.map((item, index) => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={index}>
              <div className="card h-100 shadow-sm">
                <img
                  src={item.productImage}
                  alt={item.productName}
                  className="card-img-top"
                  style={{ height: "200px", objectFit: "cover" }}
                />

                <div className="card-body d-flex flex-column">
                  {editIndex === index ? (
                    <>
                      <input
                        type="text"
                        name="productName"
                        value={editData.productName}
                        onChange={handleChange}
                        className="form-control mb-2"
                      />
                      <input
                        type="text"
                        name="productCompany"
                        value={editData.productCompany}
                        onChange={handleChange}
                        className="form-control mb-2"
                      />
                      <input
                        type="number"
                        name="productPrice"
                        value={editData.productPrice}
                        onChange={handleChange}
                        className="form-control mb-3"
                      />
                    </>
                  ) : (
                    <>
                      <h5 className="card-title">{item.productName}</h5>
                      <p className="card-text text-muted">
                        {item.productCompany}
                      </p>
                      <p className="fw-bold text-primary">
                        ₹{Number(item.productPrice).toLocaleString()}
                      </p>
                    </>
                  )}

                  {/* ✅ Action buttons */}
                  <div className="mt-auto d-flex justify-content-between">
                    {editIndex === index ? (
                      <button
                        onClick={() => handleSave(index)}
                        className="btn btn-success btn-sm"
                      >
                        Save
                      </button>
                    ) : (
                      <button
                        onClick={() => handleEdit(index)}
                        className="btn btn-warning btn-sm"
                      >
                        Edit
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(index)}
                      className="btn btn-danger btn-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

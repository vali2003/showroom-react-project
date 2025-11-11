import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [expanded, setExpanded] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    setOrders(JSON.parse(localStorage.getItem("orders")) || []);
  }, []);

  const toggle = (i) => setExpanded(expanded === i ? null : i);

  if (!orders.length)
    return (
      <div className="container py-4">
        <h2 className="fw-bold mb-4">📦 Order History</h2>
        <p className="text-muted">No orders found yet.</p>
        <button className="btn btn-secondary mt-3" onClick={() => navigate("/")}>
          ⬅️ Back to Home
        </button>
      </div>
    );

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-4">📦 Order History</h2>

      {orders.map((order, i) => (
        <div key={i} className="card mb-3 shadow-sm">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-start">
              <div>
                <h5 className="card-title mb-1">{order.name}</h5>
                <p className="mb-1 small text-muted">{order.email}</p>
                <p className="mb-1">Date: {order.date}</p>
                <p className="mb-1 fw-semibold">Total: ₹{order.total.toLocaleString()}</p>
                <span
                  className={`badge ${
                    order.status === "Delivered"
                      ? "bg-success"
                      : order.status === "Out for Delivery"
                      ? "bg-warning text-dark"
                      : "bg-secondary"
                  }`}
                >
                  {order.status}
                </span>
              </div>

              <div className="d-flex flex-column gap-2">
                <button
                  className="btn btn-outline-primary btn-sm"
                  onClick={() =>
                    navigate("/order-success", { state: { amount: order.total, user: order.name, orderId: i + 1 } })
                  }
                >
                  🚚 Track
                </button>
                <button className="btn btn-outline-secondary btn-sm" onClick={() => toggle(i)}>
                  {expanded === i ? "Hide 🔽" : "View 🔍"}
                </button>
              </div>
            </div>

            {expanded === i && (
              <ul className="list-group list-group-flush mt-3">
                {order.items.map((item, idx) => (
                  <li key={idx} className="list-group-item d-flex justify-content-between align-items-center">
                    <div>
                      <strong>{item.productName}</strong>
                      <div className="small text-muted">{item.productCompany}</div>
                    </div>
                    <span className="fw-semibold text-primary">₹{item.productPrice.toLocaleString()}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}

      <button className="btn btn-secondary mt-3" onClick={() => navigate("/")}>
        ⬅️ Back to Home
      </button>
    </div>
  );
}

// // src/pages/OrderSuccess.jsx
// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function OrderSuccess() {
//   const [order, setOrder] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const savedOrder = JSON.parse(localStorage.getItem("order"));
//     setOrder(savedOrder);
//   }, []);

//   if (!order) {
//     return (
//       <div className="container py-5 text-center">
//         <h3>No order found.</h3>
//         <button className="btn btn-primary mt-3" onClick={() => navigate("/")}>
//           Back to Home
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="container py-5 text-center">
//       <h2 className="text-success fw-bold">🎉 Order Placed Successfully!</h2>
//       <p className="mt-3">Thank you, {order.name}! Your order details are below.</p>

//       <div className="card mt-4 mx-auto" style={{ maxWidth: "560px" }}>
//         <div className="card-body text-start">
//           <h5>🧾 Order ID: {order.orderId}</h5>
//           <p>📦 {order.items.length} items</p>
//           <p>💰 Total: ₹{order.total.toLocaleString()}</p>
//           <p>🏠 Address: {order.address}</p>
//           <p>💳 Payment: {order.paymentStatus || order.paymentMode}</p>
//           <p>📅 Date: {order.date}</p>

//           <hr />
//           <h6>Items</h6>
//           <ul className="list-group">
//             {order.items.map((it, idx) => (
//               <li className="list-group-item d-flex justify-content-between align-items-center" key={idx}>
//                 <div>
//                   <strong>{it.productName}</strong>
//                   <div className="small text-muted">{it.productCompany}</div>
//                 </div>
//                 <div>₹{Number(it.productPrice).toLocaleString()}</div>
//               </li>
//             ))}
//           </ul>
//         </div>
//       </div>

//       <div className="mt-4">
//         <button className="btn btn-primary me-2" onClick={() => navigate("/")}>
//           Continue Shopping
//         </button>
//         <button
//           className="btn btn-outline-secondary"
//           onClick={() => {
//             localStorage.removeItem("order");
//             navigate("/");
//           }}
//         >
//           Done
//         </button>
//       </div>
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function OrderSuccess() {
  const location = useLocation();
  const navigate = useNavigate();
  const { amount, user } = location.state || {};
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Processing");

  useEffect(() => {
    // 🕒 Animate delivery progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setStatus("Delivered ✅");
          return 100;
        } else if (prev >= 70) {
          setStatus("Out for Delivery 🚚");
        } else if (prev >= 30) {
          setStatus("Packed 📦");
        }
        return prev + 5;
      });
    }, 300);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container text-center py-5" style={{ maxWidth: "600px" }}>
      <h2 className="fw-bold text-success mb-3">🎉 Order Placed Successfully!</h2>
      <p className="text-muted mb-4">
        Thank you, <strong>{user}</strong>! Your payment of{" "}
        <strong>₹{amount?.toLocaleString()}</strong> has been received.
      </p>

      {/* 🚚 Delivery Progress Animation */}
      <div className="position-relative my-5">
        <div
          className="progress bg-light"
          style={{
            height: "10px",
            borderRadius: "10px",
            overflow: "hidden",
          }}
        >
          <div
            className="progress-bar progress-bar-striped progress-bar-animated bg-success"
            role="progressbar"
            style={{
              width: `${progress}%`,
              transition: "width 0.3s ease",
            }}
          ></div>
        </div>

        {/* 🛻 Truck Emoji Moving Along Progress */}
        <div
          className="position-absolute"
          style={{
            top: "-30px",
            left: `calc(${progress}% - 25px)`,
            transition: "left 0.3s ease",
            fontSize: "1.8rem",
          }}
        >
          🚚
        </div>
      </div>

      <h5 className="fw-semibold text-secondary mb-4">{status}</h5>

      {/* ✅ Back to Home */}
      <button
        className="btn btn-primary fw-semibold px-4"
        onClick={() => navigate("/")}
      >
        Continue Shopping 🛍️
      </button>
    </div>
  );
}

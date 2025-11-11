// // src/pages/Checkout.jsx
// import { useNavigate } from "react-router-dom";
// import { useState, useEffect } from "react";

// export default function Checkout() {
//   const navigate = useNavigate();
//   const [cart, setCart] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const [form, setForm] = useState({
//     name: "",
//     address: "",
//     paymentMode: "Cash on Delivery",
//   });

//   // UPI modal state
//   const [showUpiModal, setShowUpiModal] = useState(false);
//   const [upiProcessing, setUpiProcessing] = useState(false);
//   const [upiMessage, setUpiMessage] = useState("Scan the QR or simulate payment.");

//   useEffect(() => {
//     const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
//     setCart(savedCart);
//   }, []);

//   const total = cart.reduce((sum, item) => sum + Number(item.productPrice || 0), 0);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const finalizeOrder = (paymentStatus = "Paid (Simulated)") => {
//     const order = {
//       ...form,
//       items: cart,
//       total,
//       date: new Date().toLocaleString(),
//       orderId: "ORD" + Math.floor(Math.random() * 1000000),
//       paymentStatus,
//     };
//     localStorage.setItem("order", JSON.stringify(order));
//     localStorage.removeItem("cart");
//     setCart([]);
//     navigate("/order-success");
//   };

//   // When user clicks Place Order
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!form.name || !form.address) {
//       alert("Please fill all details!");
//       return;
//     }

//     if (cart.length === 0) {
//       alert("Your cart is empty!");
//       return;
//     }

//     // If user selected simulated UPI, open modal instead of finalizing immediately
//     if (form.paymentMode.includes("UPI")) {
//       setShowUpiModal(true);
//       setUpiMessage("Waiting for simulated UPI payment... (you can click Simulate Success)");
//       return;
//     }

//     // Cash on Delivery or Card (simulated) -> finalize immediately
//     finalizeOrder(form.paymentMode === "Cash on Delivery" ? "Cash on Delivery" : "Paid (Simulated Card)");
//   };

//   // Simulate UPI processing: start spinner then auto-success or allow manual success/fail
//   const startUpiProcessing = (autoSuccess = true) => {
//     setUpiProcessing(true);
//     setUpiMessage("Processing payment...");

//     // Simulate network/payment delay
//     setTimeout(() => {
//       if (autoSuccess) {
//         setUpiProcessing(false);
//         setUpiMessage("Payment successful ✅");
//         // finalize order as paid
//         finalizeOrder("UPI Paid (Simulated)");
//       } else {
//         setUpiProcessing(false);
//         setUpiMessage("Payment failed ❌. Try again or choose another method.");
//       }
//     }, 2500);
//   };

//   return (
//     <div className="container py-4">
//       <h2 className="fw-bold mb-4">Checkout</h2>

//       <div className="row">
//         <div className="col-md-6">
//           <form onSubmit={handleSubmit}>
//             <div className="mb-3">
//               <label className="form-label">Full Name</label>
//               <input
//                 type="text"
//                 name="name"
//                 value={form.name}
//                 onChange={handleChange}
//                 className="form-control"
//                 placeholder="Enter your name"
//               />
//             </div>

//             <div className="mb-3">
//               <label className="form-label">Address</label>
//               <textarea
//                 name="address"
//                 value={form.address}
//                 onChange={handleChange}
//                 className="form-control"
//                 placeholder="Enter delivery address"
//               />
//             </div>

//             <div className="mb-3">
//               <label className="form-label">Payment Method</label>
//               <select
//                 name="paymentMode"
//                 value={form.paymentMode}
//                 onChange={handleChange}
//                 className="form-select"
//               >
//                 <option>Cash on Delivery</option>
//                 <option>UPI / Google Pay (Simulated)</option>
//                 <option>Debit / Credit Card (Simulated)</option>
//               </select>
//             </div>

//             <h5 className="fw-bold">Total: ₹{total.toLocaleString()}</h5>

//             <button type="submit" className="btn btn-success mt-3" disabled={loading}>
//               {form.paymentMode.includes("UPI") ? "Proceed to UPI" : "Place Order"}
//             </button>
//           </form>
//         </div>

//         <div className="col-md-6">
//           <h5 className="mb-3">Order Summary</h5>
//           {cart.length === 0 ? (
//             <p className="text-muted">Your cart is empty.</p>
//           ) : (
//             <ul className="list-group">
//               {cart.map((it, i) => (
//                 <li className="list-group-item d-flex justify-content-between" key={i}>
//                   <div>
//                     <strong>{it.productName}</strong>
//                     <div className="small text-muted">{it.productCompany}</div>
//                   </div>
//                   <div>₹{Number(it.productPrice).toLocaleString()}</div>
//                 </li>
//               ))}
//               <li className="list-group-item d-flex justify-content-between">
//                 <strong>Total</strong>
//                 <strong>₹{total.toLocaleString()}</strong>
//               </li>
//             </ul>
//           )}
//         </div>
//       </div>

//       {/* ===== UPI Modal (simple inline modal) ===== */}
//       {showUpiModal && (
//         <div
//           className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
//           style={{ background: "rgba(0,0,0,0.5)", zIndex: 1050 }}
//         >
//           <div className="bg-white rounded shadow p-4" style={{ width: 360 }}>
//             <h5 className="mb-3">Simulated Google Pay (UPI)</h5>

//             {/* Mock QR + info */}
//             <div className="d-flex gap-3 align-items-center mb-3">
//               <div style={{ width: 110, height: 110, background: "#f5f5f5", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 8 }}>
//                 {/* simple mock QR box */}
//                 <div style={{ width: 80, height: 80, background: "#000" }}></div>
//               </div>

//               <div style={{ flex: 1 }}>
//                 <div className="small text-muted">Pay ₹{total.toLocaleString()}</div>
//                 <div className="fw-semibold">UPI ID: merchant@upi</div>
//                 <div className="small text-muted">Scan QR with your UPI app or simulate below.</div>
//               </div>
//             </div>

//             <div className="mb-2">
//               <div className="small text-muted mb-1">Status:</div>
//               <div className="p-2 rounded" style={{ background: "#f8f9fa" }}>
//                 {upiProcessing ? (
//                   <div className="d-flex align-items-center gap-2">
//                     <div className="spinner-border spinner-border-sm" role="status" />
//                     <div>Processing payment...</div>
//                   </div>
//                 ) : (
//                   <div>{upiMessage}</div>
//                 )}
//               </div>
//             </div>

//             <div className="d-flex gap-2 justify-content-end mt-3">
//               {!upiProcessing && (
//                 <>
//                   <button
//                     className="btn btn-outline-secondary"
//                     onClick={() => {
//                       // simulate failure
//                       setUpiProcessing(true);
//                       setUpiMessage("Processing payment...");
//                       setTimeout(() => {
//                         setUpiProcessing(false);
//                         setUpiMessage("Payment failed ❌ — try again or choose another method.");
//                       }, 2000);
//                     }}
//                   >
//                     Simulate Fail
//                   </button>

//                   <button
//                     className="btn btn-primary"
//                     onClick={() => {
//                       // simulate success and finalize
//                       setUpiProcessing(true);
//                       setUpiMessage("Processing payment...");
//                       setTimeout(() => finalizeOrder("UPI Paid (Simulated)"), 1800);
//                     }}
//                   >
//                     Simulate Success
//                   </button>
//                 </>
//               )}

//               <button
//                 className="btn btn-outline-danger"
//                 onClick={() => {
//                   setShowUpiModal(false);
//                   setUpiProcessing(false);
//                   setUpiMessage("Scan the QR or simulate payment.");
//                 }}
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", address: "" });
  const navigate = useNavigate();

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
    const totalPrice = savedCart.reduce((sum, item) => sum + item.productPrice, 0);
    setTotal(totalPrice);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = () => {
    if (!form.name || !form.email || !form.address) {
      alert("⚠️ Please fill in all fields before placing your order.");
      return;
    }

    setIsProcessing(true);

    // Step 1: Create order (Processing)
    const newOrder = {
      ...form,
      items: cart,
      total,
      date: new Date().toLocaleString(),
      status: "Processing 🟡",
    };

    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push(newOrder);
    localStorage.setItem("orders", JSON.stringify(orders));

    // Step 2: Simulate processing time (2s)
    setTimeout(() => {
      // Step 3: Update last order status to "Delivered"
      const updatedOrders = JSON.parse(localStorage.getItem("orders")) || [];
      if (updatedOrders.length > 0) {
        updatedOrders[updatedOrders.length - 1].status = "Delivered ✅";
        localStorage.setItem("orders", JSON.stringify(updatedOrders));
      }

      // Step 4: Clear cart & navigate to success
      localStorage.removeItem("cart");
      navigate("/order-success", {
        state: { amount: total, user: form.name, status: "Delivered ✅" },
      });
    }, 3000);
  };

  // 🌀 Show processing screen
  if (isProcessing) {
    return (
      <div className="d-flex flex-column align-items-center justify-content-center vh-100 text-center">
        <div
          className="spinner-border text-success mb-3"
          style={{ width: "3rem", height: "3rem" }}
        ></div>
        <h4 className="fw-semibold text-success">Processing your order...</h4>
        <p className="text-muted mt-2">
          Please wait while we prepare your delivery 🚚
        </p>
      </div>
    );
  }

  return (
    <div className="container py-4" style={{ maxWidth: "700px" }}>
      <h2 className="fw-bold mb-4">🧾 Checkout</h2>

      {cart.length === 0 ? (
        <p className="text-muted">Your cart is empty 🛒</p>
      ) : (
        <>
          {/* 🧍 Customer Info */}
          <div className="card p-3 mb-4 shadow-sm">
            <h5 className="mb-3 fw-semibold">Customer Information</h5>
            <input
              type="text"
              className="form-control mb-3"
              name="name"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
            />
            <input
              type="email"
              className="form-control mb-3"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
            />
            <textarea
              className="form-control"
              name="address"
              placeholder="Delivery address"
              rows="3"
              value={form.address}
              onChange={handleChange}
            ></textarea>
          </div>

          {/* 🛍️ Order Summary */}
          <div className="card p-3 mb-4 shadow-sm">
            <h5 className="mb-3 fw-semibold">Order Summary</h5>
            {cart.map((item, i) => (
              <div key={i} className="d-flex justify-content-between mb-2">
                <span>{item.productName}</span>
                <span className="fw-semibold text-primary">
                  ₹{item.productPrice.toLocaleString()}
                </span>
              </div>
            ))}
            <hr />
            <div className="d-flex justify-content-between align-items-center">
              <h5>Total:</h5>
              <h4 className="text-success fw-bold">
                ₹{total.toLocaleString()}
              </h4>
            </div>
          </div>

          <button
            className="btn btn-success w-100 py-2 fw-semibold"
            onClick={handlePlaceOrder}
          >
            Place Order 💳
          </button>
        </>
      )}
    </div>
  );
}

import { useEffect, useState } from "react";
// import ManageProducts from "./ManageProducts";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

export default function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  const total = cart.reduce((sum, item) => sum + Number(item.productPrice || 0), 0);

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#AF19FF", "#FF4F81"];

  return (
    <div className="container py-4">
      <h2 className="fw-bold text-center mb-4">📊 Cart Summary</h2>

      {cart.length === 0 ? (
        <p className="text-muted text-center">No products in cart.</p>
      ) : (
        <>
          {/* ✅ Total Amount */}
          <div className="alert alert-info fw-bold fs-5 text-center mb-4">
            Total Amount: ₹{total.toLocaleString()}
          </div>

          {/* ✅ Bar Chart - Product Prices */}
          <div className="card shadow-sm mb-4 p-3">
            <h5 className="text-center mb-3">Product Prices Overview (Bar Chart)</h5>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={cart} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="productName" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="productPrice" fill="#8884d8" name="Price (₹)" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* ✅ Pie Chart - Product Price Distribution */}
          <div className="card shadow-sm p-3">
            <h5 className="text-center mb-3">Price Distribution (Pie Chart)</h5>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={cart}
                  dataKey="productPrice"
                  nameKey="productName"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {cart.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  );
}

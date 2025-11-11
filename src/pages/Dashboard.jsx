import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Line, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Tooltip, Legend);

export default function Dashboard() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [topProducts, setTopProducts] = useState([]);

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(savedOrders);

    const productCount = {};
    savedOrders.forEach((o) =>
      o.items.forEach((i) => {
        if (productCount[i.productName]) productCount[i.productName].count += 1;
        else productCount[i.productName] = { ...i, count: 1 };
      })
    );
    setTopProducts(Object.values(productCount).sort((a, b) => b.count - a.count).slice(0, 5));
  }, []);

  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const delivered = orders.filter((o) => o.status === "Delivered").length;
  const pending = orders.filter((o) => o.status !== "Delivered").length;

  const revenueData = {
    labels: orders.slice(-7).map((o) => o.date),
    datasets: [
      {
        label: "Revenue",
        data: orders.slice(-7).map((o) => o.total),
        borderColor: "#6610f2",
        backgroundColor: "rgba(102, 16, 242, 0.2)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const statusData = {
    labels: ["Delivered", "Out for Delivery", "Pending"],
    datasets: [
      {
        data: [
          delivered,
          orders.filter((o) => o.status === "Out for Delivery").length,
          pending - orders.filter((o) => o.status === "Out for Delivery").length,
        ],
        backgroundColor: ["#198754", "#fd7e14", "#6c757d"],
        hoverOffset: 6,
      },
    ],
  };

  const summaryCards = [
    { title: "Orders", value: totalOrders, color: "bg-primary" },
    { title: "Revenue", value: `₹${totalRevenue.toLocaleString()}`, color: "bg-success" },
    { title: "Delivered", value: delivered, color: "bg-warning text-dark" },
    { title: "Pending", value: pending, color: "bg-secondary" },
  ]

  return (
    <div className="container py-5">
      <h2 className="text-center mb-5 display-5 fw-bold">✨ Admin Dashboard</h2>

      {/* Summary Cards */}
      <div className="row g-4 mb-5">
        {summaryCards.map((card, i) => (
          <div key={i} className="col-md-3">
            <div className={`card h-100 text-white shadow-lg ${card.color} rounded-4`}>
              <div className="card-body text-center py-5">
                <h6 className="text-uppercase">{card.title}</h6>
                <h3 className="display-6 fw-bold">{card.value}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="row g-4 mb-5">
        <div className="col-md-6">
          <div className="card shadow rounded-4">
            <div className="card-body">
              <h5 className="card-title mb-4 fw-semibold">Revenue Last 7 Orders</h5>
              <Line data={revenueData} />
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card shadow rounded-4">
            <div className="card-body">
              <h5 className="card-title mb-4 fw-semibold">Order Status</h5>
              <Pie data={statusData} />
            </div>
          </div>
        </div>
      </div>

     

      {/* Recent Orders */}
      <h4 className="mb-3">📦 Recent Orders</h4>
      <div className="list-group mb-5">
        {orders.slice(-5).reverse().map((order, i) => (
          <div
            key={i}
            className="list-group-item d-flex justify-content-between align-items-center shadow-sm mb-2 rounded-3"
          >
            <div>
              <p className="mb-1 fw-semibold">{order.name}</p>
              <p className="small text-muted">{order.date}</p>
            </div>
            <span
              className={`badge rounded-pill ${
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
        ))}
      </div>

      {/* Top Products */}
      <h4 className="mb-3">🔥 Top Products</h4>
      <div className="row g-4 mb-5">
        {topProducts.map((p, i) => (
          <div key={i} className="col-md-4">
            <div className="card h-100 shadow p-3 rounded-4 bg-light">
              <h5 className="mb-1 fw-bold">{p.productName}</h5>
              <p className="small text-muted mb-2">{p.productCompany}</p>
              <p className="mb-1">Price: ₹{p.productPrice.toLocaleString()}</p>
              <p className="mb-0">Sold: {p.count}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

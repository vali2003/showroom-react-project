import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SimpleLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (username === "admin" && password === "12345") {
      localStorage.setItem("role", "admin");
      navigate("/admin"); // ✅ Navigate to admin dashboard
    } else if (username === "user" && password === "56789") {
      localStorage.setItem("role", "user");
      navigate("/user"); // ✅ Navigate to user dashboard
    } else {
      setError("Invalid username or password ❌");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-lg shadow-md w-80">
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full border p-2 mb-3 rounded"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border p-2 mb-4 rounded"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Login
          </button>
        </form>

        {error && <p className="text-red-500 mt-3 text-center">{error}</p>}

        <p className="text-sm text-gray-500 mt-4 text-center">
          Admin → admin / 12345 <br />
          User → user / 56789
        </p>
      </div>
    </div>
  );
}

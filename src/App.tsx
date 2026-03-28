import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";

export default function App() {
  return (
    <BrowserRouter>
      <nav className="bg-gradient-to-r from-green-600 to-emerald-500 p-4 shadow-lg">
        <div className="max-w-6xl mx-auto flex justify-between items-center text-white">
          <h1 className="text-xl font-bold">📦 Inventory System</h1>

          <div className="flex gap-6">
            <Link to="/" className="hover:text-gray-200">
              Dashboard
            </Link>
            <Link to="/products" className="hover:text-gray-200">
              Products
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto p-6">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
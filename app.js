import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductList from "./pages/ProductList";
import CartPage from "./pages/CartPage";
import AdminPage from "./pages/AdminPage";
import Navbar from "./components/Navbar";


export default function App() {
return (
    <Router>
    <Navbar />
    <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/admin" element={<AdminPage />} />
    </Routes>
    </Router>
);
}

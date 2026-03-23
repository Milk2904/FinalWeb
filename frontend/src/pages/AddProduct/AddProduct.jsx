import { useState } from "react";
import { createProduct } from "/src/services/productService.js";
import { useNavigate } from "react-router-dom";
import "./AddProduct.css";

function AddProduct() {
  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    image: "",
    stock: "",
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.category ||
      !form.price ||
      !form.image ||
      !form.stock
    ) {
      return setError("Please fill in all fields.");
    }

    try {
      await createProduct({
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      });

      navigate("/products");
    } catch (err) {
      setError("Failed to create product");
      console.error(err.response?.data);
    }
  };

  return (
    <div className="add-container">
      <form onSubmit={handleSubmit} className="add-form">
        <h2>Add Product</h2>

        {error && <p className="error">{error}</p>}

        <input
          placeholder="Product Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          <option value="">Select Category</option>
          <option value="Laptop">Laptop</option>
          <option value="Phone">Phone</option>
        </select>

        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <input
          placeholder="Image URL"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
        />

        <input
          type="number"
          placeholder="Stock"
          value={form.stock}
          onChange={(e) => setForm({ ...form, stock: e.target.value })}
        />

        <button type="submit" className="btn-save">
          Save Product
        </button>
        <button className="back-btn" onClick={() => navigate("/products")}>
          ← Back to Products
        </button>
      </form>
    </div>
  );
}

export default AddProduct;

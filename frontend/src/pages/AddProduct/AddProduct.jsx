import { useState } from "react";
import { createProduct } from "../../services/productService.js";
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
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.category || !form.price || !form.image || !form.stock) {
      return setError("Please fill in all required fields.");
    }

    setLoading(true);
    try {
      await createProduct({
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      });
      navigate("/products");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page-wrapper">
      <div className="form-card fade-in">
        <header className="form-header">
          <button className="btn-circle-back" onClick={() => navigate("/products")}>
            ←
          </button>
          <div className="title-group">
            <h1>Create New Product</h1>
            <p>Add a new item to your inventory system</p>
          </div>
        </header>

        {error && <div className="form-error-msg">{error}</div>}

        <form onSubmit={handleSubmit} className="premium-form">
          <div className="form-grid">
            <div className="form-section full">
              <label>Product Name</label>
              <input
                placeholder="Ex: iPhone 15 Pro Max"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>

            <div className="form-section">
              <label>Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                required
              >
                <option value="">Select Category</option>
                <option value="Laptop">Laptop</option>
                <option value="Phone">Smartphones</option>
                <option value="Tablet">Tablets</option>
                <option value="Watch">Watches</option>
                <option value="Audio">Audio & Sound</option>
              </select>
            </div>

            <div className="form-section">
              <label>Price ($)</label>
              <input
                type="number"
                placeholder="0.00"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                required
                min="0"
              />
            </div>

            <div className="form-section full">
              <label>Image URL</label>
              <input
                placeholder="https://images.unsplash.com/..."
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                required
              />
              {form.image && (
                <div className="form-image-preview">
                  <img src={form.image} alt="Preview" />
                  <span>Image Preview</span>
                </div>
              )}
            </div>

            <div className="form-section full">
              <label>Inventory Stock</label>
              <input
                type="number"
                placeholder="How many items available?"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                required
                min="0"
              />
            </div>
          </div>

          <footer className="form-actions-footer">
            <button type="button" className="btn-cancel-flat" onClick={() => navigate("/products")}>
              Discard
            </button>
            <button type="submit" className="btn-save-glow" disabled={loading}>
              {loading ? "Processing..." : "Publish Product →"}
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
}

export default AddProduct;

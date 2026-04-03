import { useEffect, useState } from "react";
import { getProductById, updateProduct } from "../../services/productService.js";
import { useParams, useNavigate } from "react-router-dom";
import "./EditProduct.css";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    image: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await getProductById(id);
        const p = res.data;
        setForm({
          name: p.name || "",
          price: p.price || "",
          category: p.category || "",
          stock: p.stock || "",
          image: p.image || "",
        });
      } catch (err) {
        console.error("Failed to load product", err);
        setError("Could not load product data.");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProduct(id, {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      });
      navigate(`/product/${id}`);
    } catch (err) {
      setError("Failed to update product details.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="detail-loading"><div className="spinner"></div></div>;

  return (
    <div className="form-page-wrapper">
      <div className="form-card fade-in">
        <header className="form-header">
          <button className="btn-circle-back" onClick={() => navigate("/products")}>
            ←
          </button>
          <div className="title-group">
            <h1>Fine-tune Product</h1>
            <p>Updating technical specs for <strong>{form.name}</strong></p>
          </div>
        </header>

        {error && <div className="form-error-msg">{error}</div>}

        <form onSubmit={handleSubmit} className="premium-form">
          <div className="form-grid">
            <div className="form-section full">
              <label>Product Name</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>

            <div className="form-section">
              <label>Change Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                required
              >
                <option value="Laptop">Laptop</option>
                <option value="Phone">Smartphones</option>
                <option value="Tablet">Tablets</option>
                <option value="Watch">Watches</option>
                <option value="Audio">Audio & Sound</option>
              </select>
            </div>

            <div className="form-section">
              <label>Market Price ($)</label>
              <input
                type="number"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                required
                min="0"
              />
            </div>

            <div className="form-section full">
              <label>Update Media Asset (URL)</label>
              <input
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                required
              />
              {form.image && (
                <div className="form-image-preview">
                  <img src={form.image} alt="preview" />
                  <span>Current Asset Preview</span>
                </div>
              )}
            </div>

            <div className="form-section full">
              <label>Adjust Stock Levels</label>
              <input
                type="number"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                required
                min="0"
              />
            </div>
          </div>

          <footer className="form-actions-footer">
            <button type="button" className="btn-cancel-flat" onClick={() => navigate("/products")}>
              Discard Changes
            </button>
            <button type="submit" className="btn-save-glow" disabled={saving}>
              {saving ? "Deploying Updates..." : "Sync Changes →"}
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
}

export default EditProduct;

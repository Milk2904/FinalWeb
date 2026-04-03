import { useEffect, useState } from "react";
import { getProducts, deleteProduct } from "../../services/productService.js";
import { Link, useNavigate } from "react-router-dom";
import "./Products.css";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      const res = await getProducts();
      setProducts(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await deleteProduct(id);
        fetchProducts();
      } catch (err) {
        console.error("Delete failed", err);
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const filteredProducts = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory =
      filterCategory === "all" ||
      p.category.toLowerCase() === filterCategory.toLowerCase();
    return matchSearch && matchCategory;
  });

  if (loading) return <div className="spinner"></div>;

  return (
    <div className="products-page">
      <nav className="products-navbar">
        <div className="nav-brand">SHOPMANAGER PRO</div>
        <div className="nav-actions">
          <button onClick={handleLogout} className="btn-logout">Logout</button>
        </div>
      </nav>

      <header className="hero-banner">
        <div className="hero-inner">
          <div className="hero-text">
            <h2>Inventory Dashboard</h2>
            <p>Manage your products, stock levels, and pricing in real-time.</p>
          </div>
          <Link to="/add" className="btn-add">
            <span>+</span> Add New Product
          </Link>
        </div>
      </header>

      <div className="toolbar">
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search products by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
        </div>

        <select
          className="filter-select"
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="all">All Categories</option>
          <option value="Phone">Smartphones</option>
          <option value="Laptop">Laptops</option>
          <option value="Tablet">Tablets</option>
          <option value="Watch">Watches</option>
        </select>
      </div>

      <div className="stats-bar">
        <span>Found</span>
        <span className="stats-badge">{filteredProducts.length} Products</span>
        {filterCategory !== "all" && <span className="stats-badge">in {filterCategory}</span>}
      </div>

      <main className="products-grid">
        {filteredProducts.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📦</div>
            <p>No products found matching your criteria.</p>
          </div>
        ) : (
          filteredProducts.map((p) => (
            <div className="product-card" key={p.id || p._id}>
              <div className="card-img-wrap">
                <img src={p.image || "https://via.placeholder.com/300"} alt={p.name} className="card-img" />
                <span className="card-badge">{p.category}</span>
                <span className={`card-stock-badge ${p.stock > 10 ? 'in-stock' : p.stock > 0 ? 'low-stock' : 'out-stock'}`}>
                  {p.stock > 0 ? `${p.stock} in stock` : 'Out of stock'}
                </span>
              </div>

              <div className="card-body">
                <h3 className="card-name">{p.name}</h3>
                <div className="card-category">
                  <span>📁</span> {p.category}
                </div>
                <div className="card-price">
                  ${p.price.toLocaleString()}<span>.00</span>
                </div>

                <div className="card-actions">
                  <Link to={`/product/${p.id || p._id}`} className="btn-view">
                    View
                  </Link>
                  <Link to={`/edit/${p.id || p._id}`} className="btn-edit">
                    Edit
                  </Link>
                  <button onClick={() => handleDelete(p.id || p._id)} className="btn-del">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </main>

      <footer className="products-footer">
        <p>© 2026 ShopManager Pro — Premium Inventory Control</p>
      </footer>
    </div>
  );
}

export default Products;

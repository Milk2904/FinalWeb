import { useEffect, useState } from "react";
import { getProducts, deleteProduct } from "/src/services/productService.js";
import { Link } from "react-router-dom";
import "./Products.css";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search + Filter
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");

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
    await deleteProduct(id);
    fetchProducts();
  };

  // Apply Search + Filter
  const filteredProducts = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory =
      filterCategory === "all" ||
      p.category.toLowerCase() === filterCategory.toLowerCase();

    return matchSearch && matchCategory;
  });

  if (loading) return <p className="loading">Loading...</p>;

  return (
    <div className="container">
      <div className="header">
        <h2>📦 Product List</h2>
        <Link to="/add" className="btn add">
          + Add Product
        </Link>
      </div>
      <div className="tools">
        <input
          type="text"
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search"
        />

        <select
          className="filter"
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="all">All Categories</option>
          <option value="Phone">Phone</option>
          <option value="Laptop">Laptop</option>
        </select>
      </div>

      {/* GRID */}
      <div className="grid">
        {filteredProducts.length === 0 && <p>No products found.</p>}

        {filteredProducts.map((p) => (
          <div className="card" key={p.id}>
            <img src={p.image} alt={p.name} className="card-img" />

            <div className="info">
              <h3>{p.name}</h3>
              <p>
                <strong>Category:</strong> {p.category}
              </p>
              <p>
                <strong>Price:</strong> ${p.price}
              </p>
              <p>
                <strong>Stock:</strong> {p.stock}
              </p>
            </div>

            <div className="actions">
              <Link to={`/edit/${p.id}`} className="btn edit">
                Edit
              </Link>
              <button onClick={() => handleDelete(p.id)} className="btn delete">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* FOOTER */}
      <footer className="footer">
        <p>🛍️ Product Manager © 2026 — Made by You</p>
      </footer>
    </div>
  );
}

export default Products;

import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProductById } from "../../services/productService.js";
import "./ProductDetail.css";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await getProductById(id);
        setProduct(res.data);
      } catch (err) {
        console.error("Failed to load product", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return (
    <div className="detail-loading">
      <div className="spinner"></div>
      <p>Fetching product details...</p>
    </div>
  );

  if (!product) return (
    <div className="detail-error fade-in">
      <span>🚫</span>
      <h2>Product Not Found</h2>
      <button onClick={() => navigate("/products")}>Back to Inventory</button>
    </div>
  );

  return (
    <div className="detail-page-wrapper">
      <div className="detail-container fade-in">
        <header className="detail-nav">
          <button className="btn-back-square" onClick={() => navigate("/products")}>
            ← <span>Back</span>
          </button>
          <div className="nav-title">{product.name}</div>
          <button className="btn-edit-square" onClick={() => navigate(`/edit/${id}`)}>
            Edit
          </button>
        </header>

        <main className="detail-content">
          <div className="detail-visuals">
            <div className="main-image-card">
              <img src={product.image || "https://via.placeholder.com/600"} alt={product.name} />
              <div className="image-overlay"></div>
            </div>
            <div className="image-thumbnails">
               <div className="thumb active"><img src={product.image} alt="main" /></div>
               <div className="thumb"><img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200" alt="side" /></div>
               <div className="thumb"><img src="https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=200" alt="angle" /></div>
            </div>
          </div>

          <div className="detail-info">
            <span className="info-category-tag">{product.category}</span>
            <h1 className="info-name">{product.name}</h1>
            
            <div className="info-rating">
              <span className="stars">★★★★★</span>
              <span className="rating-count">(4.8 / 5 based on 120 reviews)</span>
            </div>

            <div className="info-price-row">
              <div className="price-big">
                <span className="currency">$</span>
                {product.price.toLocaleString()}
                <span className="cents">.00</span>
              </div>
              <div className="info-stock-status">
                <span className={`dot ${product.stock > 0 ? 'active' : ''}`}></span>
                {product.stock > 0 ? `${product.stock} units available` : 'Out of Stock'}
              </div>
            </div>

            <div className="info-description">
              <h3>Product Description</h3>
              <p>
                Experience the pinnacle of technology with the <strong>{product.name}</strong>. 
                Designed for professionals and enthusiasts alike, this product offers 
                unparalleled performance in its category. Features a sleek design 
                that fits perfectly into your modern lifestyle.
              </p>
            </div>

            <div className="info-specs">
              <div className="spec-item">
                <span className="label">Warranty</span>
                <span className="val">24 Months</span>
              </div>
              <div className="spec-item">
                <span className="label">Shipping</span>
                <span className="val">Fast Delivery</span>
              </div>
              <div className="spec-item">
                <span className="label">Brand</span>
                <span className="val">Premium Pro</span>
              </div>
            </div>

            <div className="info-actions">
              <button className="btn-cart-main">
                Add to Cart
              </button>
              <button className="btn-wishlist">
                ♡
              </button>
            </div>
          </div>
        </main>

        <section className="detail-related">
          <h3>Other Details</h3>
          <p>Created Date: {new Date(product.createdAt).toLocaleDateString()}</p>
          <p>Last Modified: {new Date(product.updatedAt).toLocaleDateString()}</p>
        </section>
      </div>
    </div>
  );
}

export default ProductDetail;

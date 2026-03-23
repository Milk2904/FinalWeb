import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProductById } from "/src/services/productService.js";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await getProductById(id);
        setProduct(res.data);
      } catch (err) {
        console.error("Không lấy được sản phẩm", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <p className="loading">Loading...</p>;

  if (!product) return <p className="no-product">Không tìm thấy sản phẩm</p>;

  return (
    <div className="product-detail-container">
      <button className="back-btn" onClick={() => history.back()}>
        ⬅ Back
      </button>

      <div className="product-detail-card">
        <div className="image-section">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="info-section">
          <h2>{product.name}</h2>

          <p className="price">${product.price}</p>

          <p className="category">
            Category: <span>{product.category}</span>
          </p>

          <p className="stock">
            Stock: <span>{product.stock}</span>
          </p>

          <button className="add-to-cart">Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;

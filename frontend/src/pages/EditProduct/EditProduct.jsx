import { useEffect, useState } from "react";
import { getProductById, updateProduct } from "/src/services/productService.js";
import { useParams, useNavigate } from "react-router-dom";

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

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await getProductById(id);
        setForm({
          name: res.data.name || "",
          price: res.data.price || "",
          category: res.data.category || "",
          stock: res.data.stock || "",
          image: res.data.image || "",
        });
      } catch (err) {
        console.log(err);
      }
    };

    fetchProduct();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await updateProduct(id, {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
    });

    navigate("/products");
  };

  return (
    <div className="form-container">
      <button className="back-btn" onClick={() => navigate("/products")}>
        ← Back to Products
      </button>

      <form onSubmit={handleSubmit} className="add-form">
        <h2>Edit Product</h2>

        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <input
          placeholder="Category"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />

        <input
          type="number"
          placeholder="Stock"
          value={form.stock}
          onChange={(e) => setForm({ ...form, stock: e.target.value })}
        />

        <input
          placeholder="Image URL"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
        />

        {form.image && (
          <img src={form.image} alt="preview" className="image-preview" />
        )}
        <button type="submit" className="save-btn">
          Update
        </button>
      </form>
    </div>
  );
}

export default EditProduct;

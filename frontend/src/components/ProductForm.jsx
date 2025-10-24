import { useState } from "react";
import api from "../api/axios";

export default function ProductForm({ onAdded }) {
  const [form, setForm] = useState({
    name: "",
    price: 0,
    stock: 0,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post("/product", form);
      onAdded(response.data);
      setForm({
        name: "",
        price: 0,
        stock: 0,
      });
    } catch (error) {
      console.error("Error adding product:", error);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md mx-auto">
      <input
        type="text"
        name="name"
        placeholder="Product Name"
        value={form.name}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="price"
        placeholder="Price"
        value={form.price}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="stock"
        placeholder="Stock"
        value={form.stock}
        onChange={handleChange}
        required
      />
      <button type="submit" className="bg-blue-500 text-white py-2 px-4 rounded">
        Add Product
      </button>
    </form>
  );
}

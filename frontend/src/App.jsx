import { useEffect, useState } from "react";
import api from "./api/axios";
import ProductForm from "./components/ProductForm";

function App() {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const response = await api.get("/products");
      console.log(response.data);
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleProductAdded = (newProduct) => {
    setProducts((prev) => [...prev, newProduct]);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-center my-8">Product Management</h1>

      <ProductForm onAdded={handleProductAdded} />

      <div className="mt-8">
        {products.map((product) => (
          <div key={product.id} className="border p-4 mb-4">
            <h2 className="text-xl font-bold">{product.name}</h2>
            <p>Price: RP.{product.price}</p>
            <p>Stock: {product.stock}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

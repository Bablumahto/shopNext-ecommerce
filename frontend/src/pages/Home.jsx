import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
const API_URL = import.meta.env.VITE_API_URL;

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchProduts = async () => {
      try {
        const res = await fetch(`${API_URL}/api/products`);
        const data = await res.json();
        setProducts(data.slice(0, 4));
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduts();
  }, []);
  return (
    <div className="home-container">
      <div className="hero-banner">
        <h1>Welcome to ShopNext</h1>
        <p>Discover the best products at unbeatable prices..</p>
      </div>
      <h2>Features Products</h2>
      {loading ?
        <div>
          <h2>Loading....</h2>
        </div>
      : <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      }
    </div>
  );
}

export default Home;

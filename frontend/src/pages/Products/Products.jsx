import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Card from "../Home/Card";
import Spinner from "../../components/Spinner";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  
  useEffect(() => {
    const getProducts = async () => {
      try {
        const response = await axios.get("http://localhost:8080/products");
        setProducts(response.data.products);
        console.log(response.data.products);
        setLoading(false);
      } catch (err) {
        setError(err);
        setLoading(false);
      }
    };
    getProducts();
  }, [loading]);
  return (
    <div>
      <Header />
      <div className="w-11/12 2xl:w-[75%] max-w-6xl mx-auto pt-20">
        {loading && <Spinner />}
        {products && products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5 mt-10">
            {products.map((product) => (
              <Card
                key={product._id}
                id={product._id}
                name={product.productName}
                initialPrice={product.finalPrice}
                img={product.images[0].url}
                rating={product.averageRating}
              />
            ))}
          </div>
        ) : (
          <div className="flex justify-center items-center h-screen">
            <h1 className="text-2xl font-bold">{error}</h1>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Products;

import React, { useEffect, useState } from "react";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import Spinner from "../../../components/Spinner";
import { useParams } from "react-router-dom";
import Card from "../../Home/Card";
import axios from "axios";
const Category = () => {
  const { category } = useParams();
  const [products, setProducts] = useState();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    console.log("I am good");
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await axios.get(
          `http://localhost:8080/category/${category}`
        );
        const data = await res.data;
        setLoading(false);
        setProducts(data.products);
        console.log(data.products);
      } catch (error) {
        setLoading(false);
        setError(error);
        console.log(error);
      }
    };
    fetchProducts();
  }, [category]);
  if (loading) {
    return <Spinner />;
  }
  return (
    <div>
      <Header />
      <main className="pt-12">
        <div className="my-10 md:my-14 w-11/12 max-w-6xl 2xl:w-[75%] mx-auto">
          <p className="text-gray-400 inline-block">Home</p> /
          <p className="inline-block"> Category</p>
        </div>
        <div className="w-11/12 max-w-6xl 2xl:w-[75%] mx-auto">
          <h3 className="text-2xl md:text-4xl font-semibold capitalize">
            {category}
          </h3>
          {error && (
            <p className="text-red-500">{error.response?.data?.message}</p>
          )}
          {products && products.length === 0 && (
            <p className="text-gray-500">No products found in this category.</p>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5 mt-10">
            {products &&
              products.length > 0 &&
              products.map((product) => {
                return (
                  <Card
                    key={product._id}
                    discount={product.discount}
                    img={product.thumbnail[0].url}
                    name={product.name}
                    initialPrice={product.price}
                    slashedPrice={product.price}
                    rating={product.averageRating}
                  />
                );
              })}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Category;

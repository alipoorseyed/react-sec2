
import { useEffect, useState } from "react";
import axios from "axios";
import { CircleLoader } from "react-spinners";
import { FaStar } from "react-icons/fa6";
import { Link } from "react-router";
import { useCart } from "../context/useCart";
import CartButton from "./CartButton";

function Stars({ rating = 0 }) {
  const score = Number(rating) || 0;

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <FaStar
          key={star}
          className={star <= Math.round(score) ? "text-amber-400" : "text-gray-200"}
          size={14}
        />
      ))}
      <span className="text-sm text-gray-500 ml-1">{score.toFixed(1)}</span>
    </div>
  );
}

function formatPrice(price) {
  return `$${Number(price).toFixed(2)}`;
}

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    let ignore = false;

    async function getProducts() {
      try {
        const response = await axios.get("https://dummyjson.com/products");

        if (!ignore) {
          setProducts(response.data.products);
        }
      } catch (error) {
        console.log(error);
        if (!ignore) setError(true);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    getProducts();

    return () => {
      ignore = true;
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex justify-center items-center">
        <CircleLoader color="#36d7b7" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-50">
        <p className="text-red-500 text-lg">مشکلی در دریافت محصولات پیش آمده است!</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-7xl mx-auto">

        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Our Products</h1>
            <p className="text-gray-500 mt-2">
              Explore our latest products
            </p>
          </div>
          <CartButton />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => {
            const discountedPrice =
              product.price * (1 - product.discountPercentage / 100);

            return (
              <div
                key={product.id}
                className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <Link to={`/products/${product.id}`} className="text-left flex-1">
                  <div className="relative bg-gray-50 h-56 flex items-center justify-center p-5">
                    {product.discountPercentage > 0 && (
                      <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                        {Math.round(product.discountPercentage)}% OFF
                      </span>
                    )}

                    <img
                      src={product.thumbnail || product.images?.[0]}
                      alt={product.title}
                      className="w-full h-full object-contain group-hover:scale-110 transition duration-300"
                    />
                  </div>

                  <div className="p-4 pb-2">
                    <p className="text-xs text-gray-400 uppercase tracking-wide">
                      {product.category}
                    </p>

                    <h2 className="font-semibold text-gray-800 text-base mt-2 h-12 overflow-hidden">
                      {product.title}
                    </h2>

                    <div className="mt-3">
                      <Stars rating={product.rating} />
                    </div>

                    <div className="flex justify-between items-center mt-4">
                      <div>
                        <p className="text-lg font-bold text-gray-900">
                          {formatPrice(discountedPrice)}
                        </p>

                        {product.discountPercentage > 0 && (
                          <p className="text-sm text-gray-400 line-through">
                            {formatPrice(product.price)}
                          </p>
                        )}
                      </div>

                      <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-lg">
                        {product.stock > 0 ? "In Stock" : "Out of Stock"}
                      </span>
                    </div>
                  </div>
                </Link>

                <div className="px-4 pb-4">
                  <button
                    onClick={() => addToCart(product)}
                    disabled={product.stock <= 0}
                    className="w-full bg-gray-900 text-white py-2 rounded-xl hover:bg-gray-700 transition disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}

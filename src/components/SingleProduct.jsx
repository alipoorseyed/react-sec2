
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import axios from "axios";
import { CircleLoader } from "react-spinners";
import { FaStar } from "react-icons/fa6";
import { useCart } from "../context/useCart";
import CartButton from "./CartButton";

function Stars({ rating = 0 }) {
  const score = Number(rating) || 0;

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <FaStar
          key={star}
          size={15}
          className={star <= Math.round(score) ? "text-amber-400" : "text-gray-200"}
        />
      ))}
      <span className="text-sm text-gray-500 ml-2">{score.toFixed(1)}</span>
    </div>
  );
}

function formatPrice(price) {
  return `$${Number(price).toFixed(2)}`;
}

export default function SingleProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  function handleAddToCart() {
    if (!product || product.stock <= 0) return;
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  useEffect(() => {
    let ignore = false;

    async function getProduct() {
      setLoading(true);
      setError(false);

      try {
        const response = await axios.get(
          `https://dummyjson.com/products/${id}`
        );

        if (!ignore) {
          setProduct(response.data);
          setSelectedImage(
            response.data.thumbnail || response.data.images?.[0] || ""
          );
        }
      } catch (error) {
        console.log(error);
        if (!ignore) setError(true);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    getProduct();

    return () => {
      ignore = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-50">
        <CircleLoader color="#36d7b7" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-50">
        <p className="text-red-500 text-lg">Product not found!</p>
      </div>
    );
  }

  const images = product.images?.length
    ? product.images
    : product.thumbnail
      ? [product.thumbnail]
      : [];

  const discountedPrice =
    product.price * (1 - product.discountPercentage / 100);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-6xl mx-auto">

        <div className="flex items-center justify-between gap-4 mb-6">
          <button
            onClick={() => navigate(-1)}
            className="text-gray-500 hover:text-black transition"
          >
            ← Back to products
          </button>
          <CartButton />
        </div>

        {/* Product details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">

          {/* Images */}
          <div>
            <div className="bg-gray-50 rounded-xl h-80 md:h-105 flex items-center justify-center p-5">
              {selectedImage ? (
                <img
                  src={selectedImage}
                  alt={product.title}
                  className="w-full h-full object-contain"
                />
              ) : (
                <p className="text-gray-400">No image available</p>
              )}
            </div>

            <div className="flex gap-3 mt-4 flex-wrap">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(image)}
                  className={`w-20 h-20 rounded-lg border p-2 transition ${
                    selectedImage === image
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-gray-400"
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.title} ${index + 1}`}
                    className="w-full h-full object-contain"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Information */}
          <div className="flex flex-col justify-center">
            <span className="text-sm text-blue-600 bg-blue-50 px-3 py-1 rounded-full w-fit">
              {product.category}
            </span>

            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mt-4">
              {product.title}
            </h1>

            <p className="text-sm text-gray-400 mt-2">
              Brand: {product.brand || "Unknown"}
            </p>

            <div className="mt-4">
              <Stars rating={product.rating} />
            </div>

            <p className="text-gray-500 leading-7 mt-5">
              {product.description}
            </p>

            {/* Price */}
            <div className="mt-6 p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-3xl font-bold text-gray-900">
                  {formatPrice(discountedPrice)}
                </span>

                {product.discountPercentage > 0 && (
                  <span className="text-sm text-gray-400 line-through">
                    {formatPrice(product.price)}
                  </span>
                )}
              </div>

              {product.discountPercentage > 0 && (
                <p className="text-sm text-red-500 mt-2">
                  You save {formatPrice(product.price - discountedPrice)}
                  {" "}({product.discountPercentage.toFixed(1)}% OFF)
                </p>
              )}
            </div>

            {/* Stock */}
            <div className="flex items-center justify-between mt-6 border-b border-gray-100 pb-4">
              <span className="text-gray-500">Availability</span>
              <span className={product.stock > 0 ? "text-green-600 font-medium" : "text-red-500 font-medium"}>
                {product.availabilityStatus}
              </span>
            </div>

            <div className="flex items-center justify-between mt-4">
              <span className="text-gray-500">Stock</span>
              <span className="font-semibold text-gray-800">
                {product.stock} items
              </span>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className="w-full mt-7 bg-gray-900 text-white py-3 rounded-xl hover:bg-gray-700 transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {product.stock <= 0
                ? "Out of Stock"
                : added
                  ? "Added ✓"
                  : "Add to Cart"}
            </button>
          </div>
        </div>

        {/* Additional information */}
        <div className="mt-8 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            Product Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-sm text-gray-400">SKU</p>
              <p className="font-medium mt-2">{product.sku}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-sm text-gray-400">Warranty</p>
              <p className="font-medium mt-2">{product.warrantyInformation}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-sm text-gray-400">Shipping</p>
              <p className="font-medium mt-2">{product.shippingInformation}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-sm text-gray-400">Return Policy</p>
              <p className="font-medium mt-2">{product.returnPolicy}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-sm text-gray-400">Minimum Order</p>
              <p className="font-medium mt-2">
                {product.minimumOrderQuantity} items
              </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-sm text-gray-400">Weight</p>
              <p className="font-medium mt-2">{product.weight}</p>
            </div>
          </div>

          {/* Tags */}
          {product.tags?.length > 0 && (
            <div className="mt-6">
              <h3 className="font-semibold text-gray-700 mb-3">Tags</h3>
              <div className="flex gap-2 flex-wrap">
                {product.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Reviews */}
        <div className="mt-8 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            Customer Reviews ({product.reviews?.length || 0})
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {product.reviews?.length > 0 ? (
              product.reviews.map((review, index) => (
                <div
                  key={index}
                  className="border border-gray-100 rounded-xl p-4"
                >
                  <div className="flex justify-between items-center gap-3">
                    <h3 className="font-semibold text-gray-800">
                      {review.reviewerName}
                    </h3>
                    <Stars rating={review.rating} />
                  </div>

                  <p className="text-gray-500 text-sm mt-4 leading-6">
                    {review.comment}
                  </p>

                  <p className="text-xs text-gray-400 mt-3">
                    {new Date(review.date).toLocaleDateString()}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-gray-500">No reviews yet.</p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

import { useState } from "react";
import { Link } from "react-router";
import { FaTrash, FaMinus, FaPlus } from "react-icons/fa6";
import { useCart } from "../context/useCart";

function formatPrice(price) {
  return `$${Number(price).toFixed(2)}`;
}

export default function Cart() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
  } = useCart();
  const [message, setMessage] = useState("");

  function handleCheckout() {
    clearCart();
    setMessage("سفارش شما با موفقیت ثبت شد!");
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Shopping Cart</h1>
            <p className="text-gray-500 mt-2">
              {totalItems > 0
                ? `${totalItems} item${totalItems > 1 ? "s" : ""} in your cart`
                : "Your cart is ready for some products"}
            </p>
          </div>
          <Link
            to="/products"
            className="text-gray-500 hover:text-black transition"
          >
            ← Continue shopping
          </Link>
        </div>

        {message && (
          <div className="mb-6 bg-green-50 text-green-700 border border-green-200 rounded-xl p-4">
            {message}
          </div>
        )}

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-10 text-center">
            <p className="text-xl font-semibold text-gray-800">
              سبد خرید شما خالی است
            </p>
            <p className="text-gray-500 mt-2">
              محصولات را ببینید و چیزی به سبد اضافه کنید.
            </p>
            <Link
              to="/products"
              className="inline-block mt-6 bg-gray-900 text-white px-6 py-3 rounded-xl hover:bg-gray-700 transition"
            >
              Go to Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <div className="lg:col-span-2 flex flex-col gap-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-4"
                >
                  <div className="bg-gray-50 rounded-xl w-24 h-24 shrink-0 flex items-center justify-center p-2">
                    {item.thumbnail ? (
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <span className="text-xs text-gray-400">No image</span>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/products/${item.id}`}
                      className="font-semibold text-gray-800 hover:text-blue-600 transition line-clamp-2"
                    >
                      {item.title}
                    </Link>
                    <p className="text-gray-900 font-bold mt-2">
                      {formatPrice(item.price)}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      Stock: {item.stock}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 hover:border-gray-400 disabled:opacity-40 disabled:cursor-not-allowed transition"
                    >
                      <FaMinus size={12} />
                    </button>
                    <span className="w-8 text-center font-semibold">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      disabled={item.quantity >= item.stock}
                      className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 hover:border-gray-400 disabled:opacity-40 disabled:cursor-not-allowed transition"
                    >
                      <FaPlus size={12} />
                    </button>
                  </div>

                  <div className="text-right shrink-0 w-24">
                    <p className="font-bold text-gray-900">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="mt-2 text-red-500 hover:text-red-700 inline-flex items-center gap-1 text-sm transition"
                    >
                      <FaTrash size={12} />
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 lg:sticky lg:top-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Order Summary
              </h2>

              <div className="flex justify-between text-gray-500 mb-2">
                <span>Items</span>
                <span>{totalItems}</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-gray-900 border-t border-gray-100 pt-3 mt-3">
                <span>Total</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full mt-6 bg-gray-900 text-white py-3 rounded-xl hover:bg-gray-700 transition"
              >
                Checkout
              </button>
              <button
                onClick={clearCart}
                className="w-full mt-3 border border-gray-200 text-gray-600 py-3 rounded-xl hover:border-gray-400 hover:text-black transition"
              >
                Clear Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

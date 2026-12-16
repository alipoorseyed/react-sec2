import { Link } from "react-router";
import { FaCartShopping } from "react-icons/fa6";
import { useCart } from "../context/useCart";

export default function CartButton({ className = "" }) {
  const { totalItems } = useCart();

  return (
    <Link
      to="/cart"
      className={`relative inline-flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-xl hover:bg-gray-700 transition ${className}`}
    >
      <FaCartShopping />
      <span>Cart</span>
      {totalItems > 0 && (
        <span className="absolute -top-2 -right-2 min-w-6 h-6 px-1 flex items-center justify-center text-xs font-semibold bg-red-500 text-white rounded-full">
          {totalItems}
        </span>
      )}
    </Link>
  );
}

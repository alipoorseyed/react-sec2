
import { useNavigate } from "react-router";
import { FaArrowLeft } from "react-icons/fa6";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-center px-4">
      <div className="text-center max-w-md">
        <h1 className="text-9xl font-extrabold text-gray-200">
          404
        </h1>

        <h2 className="text-3xl font-bold text-gray-800 mt-2">
          Page Not Found!
        </h2>

        <p className="text-gray-500 mt-4 leading-7">
          Sorry, the page you're looking for doesn't exist
          or may have been moved.
        </p>

        <button
          onClick={() => navigate("/")}
          className="mt-8 inline-flex items-center gap-3 bg-gray-900 text-white px-6 py-3 rounded-xl hover:bg-gray-700 transition"
        >
          <FaArrowLeft />
          Back to Home
        </button>
      </div>
    </div>
  );
}

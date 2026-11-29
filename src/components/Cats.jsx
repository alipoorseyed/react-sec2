import { useState, useEffect, use } from "react";
import axios from "axios";
import { CircleLoader } from "react-spinners";

export default function Cats() {
  const [cats, setCats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  function handleClick(id) {
    window.location.href = `https://codekeep.ir/${id}`;
  }
  useEffect(() => {
    async function getCats() {
      try {
        const response = await axios.get(
          "https://api.thecatapi.com/v1/images/search?size=med&mime_types=jpg&format=json&has_breeds=true&order=RANDOM&page=0&limit=10",
        );
        console.log(response.data);
        setCats(response.data);
      } catch (error) {
        console.log(error);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    getCats();
  }, []);

  if (loading) {
    return (
      <div className="h-screen bg-gray-300 flex justify-center items-center p-4">
        <CircleLoader color="#36d7b7" />
      </div>
    );
  } else if (error) {
    return (
      <div className="h-screen bg-gray-300 flex justify-center items-center p-4">
        <p>محصولات موجود نیستند ....</p>
      </div>
    );
  } else {
    return (
      <div className="h-screen bg-gray-300 flex justify-start content-start p-4 gap-4 flex-wrap">
        {cats.map((element) => {
          return (
            <div
              onClick={() => handleClick(element.id)}
              className="bg-white p-4 border-2 border-amber-200 w-1/5 max-w-[24%] grow flex flex-col justify-start items-center"
            >
              <img className="w-30 h-32" src={element.url} alt="" />
              <p className="text-xl font-bold text-black/70 ">{element.id}</p>
            </div>
          );
        })}
      </div>
    );
  }
}

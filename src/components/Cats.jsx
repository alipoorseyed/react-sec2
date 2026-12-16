import { useState, useEffect, use, useContext } from "react";
import axios from "axios";
import { CircleLoader } from "react-spinners";
import CatCard from "./CatCard";
import { UserContext } from "../context/UserContext";
import { ThemeContext } from "../context/ThemeContext";
import { Link } from "react-router";
export default function Cats() {
  const [cats, setCats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [name , setName] = useState("");
  const {user , setUser} = useContext(UserContext);
  const {theme , toggleTheme} = useContext(ThemeContext);
  console.log(theme);
  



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
            <CatCard theme={theme} children={<CatCard handleClick={handleClick} id={element.id} url={element.url} />} handleClick={handleClick} id={element.id} url={element.url} />
          );
        })}
        <input onChange={(e) => setName(e.target.value)} className="bg-gray-200 p-4 w-40 h-4" type="text" placeholder="نام را وارد کنید" />
        <button onClick={() => setUser(({nameFamily: name}))} className="bg-green-500 p-4 text-white">تایید</button>
        <button onClick={toggleTheme}>
          {theme === "light" ? "تاریک" : "روشن"}
        </button>
        <a href={"/"}>رفتن به صفحه اصلی</a>
      </div>
    );
  }
}

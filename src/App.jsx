import { useState } from "react";
import Card from "./components/Card";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Section1 from "./components/Section1";
import Train from "./components/Train";
import Timer from "./components/Timer";
import Cats from "./components/Cats";

function App() {
  // const name = "reza";

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const [courses, setCourse] = useState([
    {
      price: 10000,
      name: "react",
      show: true,
    },
    {
      price: 20000,
      name: "Django",
      show: true,
    },
    {
      price: 30000,
      name: "Nextjs",
      show: false,
    },
    {
      price: 20000,
      name: "devops",
      show: true,
    },
    {
      price: 30000,
      name: "wordpress",
      show: false,
    },
  ]);

  function handleAdd() {
    const newcourses = courses;
    newcourses.push({ name: name, price: price, show: true });

    setCourse(newcourses);
  }
  return (
    <div>
      <Header family={"poorseyed"} name={"session 3"} />
      {/* <Footer /> */}
      <input
        className="bg-blue-200 p-2 rounded-lg"
        onChange={(event) => setName(event.target.value)}
        type="text"
        placeholder="اسم کورس"
      />
      <input
        className="bg-blue-200 p-2 rounded-lg mr-2"
        onChange={(event) => setPrice(event.target.value)}
        type="text"
        placeholder="قیمت "
      />
      <button
        className="bg-amber-100 p-2.5 rounded-lg mr-2 cursor-pointer"
        onClick={handleAdd}
      >
        add course
      </button>
      <div className="flex justify-start items-center gap-1 bg-blue-300 p-2  overflow-x-scroll">
        {courses
          .filter((element) => {
            return element.show === false && element.price > 10000;
          })
          .map((element, index) => (
            <Card item={element} key={index} />
          ))}
      </div>
      <Section1 />

      <Train />
      <Cats />
    </div>
  );
}

export default App;

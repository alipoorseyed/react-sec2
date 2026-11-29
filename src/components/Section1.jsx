import { useState } from "react";

function Section1() {
  const [visible, setVisible] = useState(true);
  const [counter, setCounter] = useState(0);
  const [name, setName] = useState("");
  const [error , setError] = useState("") 

  const [phone, setphone] = useState("");
  function handleClick() {
    // if (count === "saba") {
    //   setCount("donya");
    // } else {
    //   setCount("saba");
    // }
    // count === "saba" ? setCount("donya") : setCount("saba");
    setVisible((prev) => !prev);
    console.log(visible);
  }

  function handleCount() {
    // if (counter >= 3) {
    //   alert("نرو بالاتر");
    //   return;
    // }

    // const newPhone = phone.trim(" ")
    const newPhone = phone.replace(/\s/g, "");

    console.log(newPhone);
    

    // setCounter((prev) => prev + 1);
    if(newPhone.length != 11){
      setError("شماره همراه باید 11 رقم باشد")
      setTimeout(() => {
        setError("")
      }, 3000);
      return
    }

    if(newPhone.slice(0,2) !== "09"){
      setError("شماره همراه باید با 09 شروع شود")
      setTimeout(() => {
        setError("")
      }, 3000);
      return
    }

    alert("اطلاعات ثبت شد")
    
  }

  function handleName(event) {
    setName(event.target.value);
    // setName(event.target.value)
  }

  function handlePhone(event) {
    setphone(event.target.value)
  }

  return (
    <div className="flex flex-col justify-start items-center-safe bg-fuchsia-200 p-3">
      <button className="cursor-pointer bg-amber-100 p-2" onClick={handleClick}>
        click me
      </button>
      {/* <p>my box is : {visible ? "visible" : "hidden"}</p>
      <div
        className={`bg-blue-400 w-14 h-14 mt-2.5 ${visible === false ? "hidden" : ""}`}
      ></div> */}

      {/* <p>my counter is : {counter}</p>
      <button
        className="cursor-pointer bg-red-300 p-2 mt-3"
        onClick={handleCount}
      >
        PLUS
      </button> */}
      <p>my name is : {name}</p>

      <input
        onChange={handlePhone}
        type="tel"
        placeholder="شماره خود را وارد کنید"
        className="w-56 pr-3 h-8 bg-white rounded-md placeholder:text-right text-right"
      />
      <p className="text-red-600 mt-2 text-sm">{error}</p>
      <div className="relative w-56 mt-4">
        <input
          placeholder="اسم خود را وارد کنید"
          onChange={handleName}
          className="w-full pr-3 h-8 bg-white rounded-md"
          type={visible ? "text" : "password"}
          name=""
          id=""
        />
        <img
          src={visible ? "view.png" : "hide.png"}
          className="w-6 absolute left-2 top-1/2 -translate-y-1/2 cursor-pointer"
          alt=""
          srcset=""
          onClick={handleClick}
        />
      </div>
      <button
        className="cursor-pointer bg-green-400 p-2 mt-3"
        onClick={handleCount}
      >
        Submit
      </button>
    </div>
  );
}

export default Section1;

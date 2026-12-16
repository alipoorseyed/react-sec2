import axios from "axios";
import { useState } from "react";

export default function Chats() {
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [description, setDescription] = useState("");

  async function handleSubmit() {
    try {
      const response = await axios.post(
        "https://api.codekeep.ir/api/Auth/CreateMoshavere",
        {
          name,
          phoneNumber,
          description,
        },
    {
        headers: { 
            Accept: "application/json",
         }
    }
      );
      console.log(response.data);
      
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div>
      <div className="flex justify-center items-center gap-3">
        <input
          className="bg-amber-100 p-4 border-2 outline-none border-amber-400"
          type="text"
          placeholder="نام خود را وارد کنید"
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="bg-amber-100 p-4 border-2 outline-none border-amber-400"
          type="text"
          placeholder="شماره تلفن خود را وارد کنید"
          onChange={(e) => setPhoneNumber(e.target.value)}
        />
        <input
          className="bg-amber-100 p-4 border-2 outline-none border-amber-400"
          type="text"
          placeholder="توضیحات خود را وارد کنید"
          onChange={(e) => setDescription(e.target.value)}
        />
        <button
          onClick={handleSubmit}
          className="bg-amber-500 text-white p-4 border-2 border-amber-400 hover:bg-amber-600 cursor-pointer"
        >
          ارسال
        </button>
      </div>
    </div>
  );
}

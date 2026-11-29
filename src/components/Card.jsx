function Card({ item }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md border-2 border-red-200 min-w-[30%]">
      <p>course name : {item.name}</p>
      <p
        className={`${item.price > 10000 ? "text-red-500" : "text-green-500"}`}
      >
        course price :{" "}
        {item.price === 20000
          ? "معمولی"
          : item.price > 20000
            ? "گرون"
            : "ارزان"}
      </p>
    </div>
  );
}

export default Card;

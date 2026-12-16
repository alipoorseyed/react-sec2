export default function CatCard({ id , url , handleClick , children , theme }) {

  return (
    <div
      onClick={() => handleClick(id)}
      className={`p-4 border-2 w-1/5 max-w-[24%] grow flex flex-col justify-start items-center ${theme === "light" ? "bg-white" : "bg-gray-800"}`}
    >
      <img className="w-30 h-32" src={url} alt="" />
      <p className={`text-xl font-bold ${theme === "light" ? "text-black/70" : "text-white"}`}>{id}</p>
      {children}
    </div>
  );
}

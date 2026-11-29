import { useState, useEffect } from "react";

function Train() {
  const [time, setTime] = useState(10);

  function reset() {
    setTime(10);
  }

  useEffect(() => {
    if (time <= 0) {
      return;
    }
   const id =  setTimeout(() => {
      setTime(time - 1);
    }, 1000);
    return () => clearTimeout(id);
  }, [time]);

  return (
    <div className="bg-red-200 h-screen">
      <p>{time}</p>
      <button onClick={reset} className="bg-amber-200 rounded-2xl p-3.5">
        reset timer
      </button>
    </div>
  );
}

export default Train;

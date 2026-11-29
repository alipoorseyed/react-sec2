import { useState, useEffect } from "react";

export default function Timer() {
  const [seconds, setSeconds] = useState(60);

  function start(){
    const id = setInterval(() => {
      setSeconds(prev => {
        if (prev <= 55) {
          clearInterval(id); // به صفر رسیدیم، تایمر را متوقف کن
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(id);
  }

  useEffect(() => {
    return start();
  }, []);

  const restart = () => {
    setSeconds(60);
    start()
  };

  return (
    <div>
      <h1>{seconds}</h1>
      <button onClick={restart}>شروع مجدد</button>
    </div>
  );
}
import { createContext, useState } from "react";

export const ThemeContext = createContext(null);

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  function toggleTheme() {
    setTheme((prev) => {
        if (prev === "light") {
            localStorage.setItem("theme", "dark");
            return "dark";
        } else {
            localStorage.setItem("theme", "light");
            return "light";
        }
    })
  }

  return (
    <ThemeContext.Provider value={{ theme , toggleTheme }}>

      {children}
    </ThemeContext.Provider>
  );
}

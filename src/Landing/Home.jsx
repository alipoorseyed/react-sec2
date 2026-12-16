import { useContext } from "react";
import Section2 from "../components/Section2";
import { UserContext } from "../context/UserContext";
import { ThemeContext } from "../context/ThemeContext";

export default function Home() {
  const { user, setUser } = useContext(UserContext);
  const { theme, setTheme } = useContext(ThemeContext);
  console.log(user);
  
  return (
    <div>
      salam
      <Section2 name={user?.name} />
    </div>
  );
}

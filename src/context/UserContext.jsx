import axios from "axios";
import { createContext, useEffect, useState } from "react";
import Cookies from "js-cookie";

export const UserContext = createContext(null);

export default function UserProvider({ children }) {
  const [user, setUser] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    async function getUser() {
      const token = Cookies.get("token");
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const response = await axios.get(
          "https://api.codekeep.ir/api/Auth/GetUserInfo",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        setUser(response.data.data.userInfo);
      } catch (error) {
        setUser(null);
        console.log(error);
      }finally {
        setLoading(false);
      }
    }

    getUser();
  } , []);

  return (
    <UserContext.Provider value={{ user, setUser , loading }}>
      {children}
    </UserContext.Provider>
  );
}

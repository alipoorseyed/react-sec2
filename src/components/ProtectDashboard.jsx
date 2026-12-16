import axios from "axios";
import Cookies from "js-cookie";
import { useContext, useEffect } from "react";
import { useNavigate } from "react-router";
import { UserContext } from "../context/UserContext";

export default function ProtectDashboard({ children }) {
  const navigate = useNavigate();
  const {user, loading} = useContext(UserContext);
  useEffect(() => {
    if(user === null || user === "" && loading === false){
      navigate("/" , {replace : true});
    }
  }, [loading]);

  return <>{children}</>;
}

import { createBrowserRouter } from "react-router";
import Home from "../Landing/Home";
import Cats from "../components/Cats";
import Products from "../components/Products";
import SingleProduct from "../components/SingleProduct";
import Profile from "../components/Profile";
import ProtectDashboard from "../components/ProtectDashboard";
import Chats from "../components/Chats";
import Cart from "../components/Cart";
import PortfolioPage from "../portfolio/PortfolioPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/cats",
    element: <Cats />,
  },
  {
    path: "/products",
    element: <Products />,
  },
  {
    path: "/products/:id",
    element: <SingleProduct />,
  },
  {
    path: "/dashboard",
    element: (
      <ProtectDashboard>
        <Profile />
      </ProtectDashboard>
    ),
  },
  {
    path: "/chats",
    element: <Chats />,
  },
  {
    path: "/cart",
    element: <Cart />,
  },
  {
    path: "/portfolio",
    element: <PortfolioPage />,
  },
]);

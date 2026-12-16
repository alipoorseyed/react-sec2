import { RouterProvider } from "react-router";
import { router } from "./routes/routes";
import UserProvider from "./context/UserContext";
import ThemeProvider from "./context/ThemeContext";
import CartProvider from "./context/CartContext";
function App() {
  return (
    <>
      <UserProvider>
        <ThemeProvider>
          <CartProvider>
            <RouterProvider router={router} />
          </CartProvider>
        </ThemeProvider>
      </UserProvider>
    </>
  );
}

export default App;

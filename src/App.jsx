import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./components/Navbar";
import Cart from "./pages/cart/Cart";
import Shop from "./pages/shop/Shop";
import ShopContextProvider from "./context/ShopContext";
import ThemeContextProvider from "./context/ThemeContext";
import "./App.css";
function App() {
  return (
    <div>
      <ThemeContextProvider>
        <ShopContextProvider>
          <BrowserRouter>
            <NavBar />
            <Routes>
              <Route index element={<Shop />} />
              <Route path="/cart" element={<Cart />} />
            </Routes>
          </BrowserRouter>
        </ShopContextProvider>
      </ThemeContextProvider>
    </div>
  );
}

export default App;

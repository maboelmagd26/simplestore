import { useState } from "react";
import { ShopContext } from "./shopContexts";
import {
  getInitialCartItems,
  getItemsNumber,
  getTotalItemsPrice,
  formatCurrency,
} from "../utilities/cartUtils";

const ShopContextProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(getInitialCartItems());
  function addToCart(itemId) {
    setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
  }
  function removeCartItem(itemId) {
    setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
  }
  function updateCartItems(itemCounter, itemId) {
    setCartItems((prev) => ({ ...prev, [itemId]: itemCounter }));
  }

  const value = {
    cartItems,
    addToCart,
    removeCartItem,
    updateCartItems,
    getTotalItemsPrice,
    getItemsNumber,
    formatCurrency,
  };
  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export default ShopContextProvider;

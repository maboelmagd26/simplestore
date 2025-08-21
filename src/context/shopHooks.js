import { useContext } from "react";
import { ShopContext } from "./shopContexts";

export const useShop = () => useContext(ShopContext);

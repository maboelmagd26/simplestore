import { NavLink, useLocation } from "react-router-dom";
import { Storefront, ShoppingCart } from "phosphor-react";
import "./navbar.css";
import { useShop } from "../context/shopHooks";
import { getItemsNumber } from "../utilities/cartUtils";
const Navbar = () => {
  const { cartItems } = useShop();
  const itemsNumber = getItemsNumber(cartItems);
  console.log(itemsNumber);
  const location = useLocation();
  const path = location.pathname;
  return (
    <div className="navbar">
      <div className="links">
        <NavLink to="/">
          <Storefront size={32} color={path === "/" ? "teal" : "white"} />
        </NavLink>
        <NavLink to="/cart">
          <ShoppingCart size={32} color={path === "/cart" ? "teal" : "white"} />
          <div className="number">
            <span>{itemsNumber}</span>
          </div>
        </NavLink>
      </div>
    </div>
  );
};

export default Navbar;

import "./cart.css";
import { useShop } from "../../context/shopHooks";
import { formatCurrency } from "../../utilities/cartUtils";
const CartItem = ({ id, productName, productImage, price }) => {
  const { cartItems, addToCart, removeCartItem, updateCartItems } = useShop();
  return (
    <div className="cartItem">
      <img src={productImage} alt={productName} />
      <div className="description">
        <p>
          <b>{productName}</b>
        </p>
        <p>{formatCurrency(price)}</p>
        <div className="countHandler">
          <button onClick={() => removeCartItem(id)}>-</button>
          <input
            type="text"
            value={cartItems[id]}
            onChange={(e) => updateCartItems(+e.target.value, id)}
          />
          <button onClick={() => addToCart(id)}>+</button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;

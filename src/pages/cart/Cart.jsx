import { PRODUCTS } from "../../data/products";
import { useNavigate } from "react-router-dom";
import CartItem from "./CartItem";
import { useShop } from "../../context/shopHooks";
import { formatCurrency, getTotalItemsPrice } from "../../utilities/cartUtils";
const Cart = () => {
  const { cartItems } = useShop();
  const totalPrice = getTotalItemsPrice(cartItems);
  const formattedPrice = formatCurrency(totalPrice, true);
  const backToShop = useNavigate();
  return (
    <div className="cart">
      <div>
        <h1>Your Cart Items</h1>
      </div>
      <div className="cartItems">
        {PRODUCTS.filter((product) => cartItems[product.id] !== 0).map(
          (product) => (
            <CartItem key={product.id} {...product} />
          )
        )}
      </div>
      {totalPrice > 0 ? (
        <div className="checkout">
          <p>subtotal : {formattedPrice}</p>
          <button onClick={() => backToShop(-1)}>Continue Shopping</button>
          <button>Checkout</button>
        </div>
      ) : (
        <div className="empty">
          <h1>Your cart is Empty</h1>
          <button onClick={() => backToShop(-1)}>Shop Now</button>
        </div>
      )}
    </div>
  );
};

export default Cart;

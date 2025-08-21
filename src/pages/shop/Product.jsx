import { useShop } from "../../context/shopHooks";
import { formatCurrency } from "../../utilities/cartUtils";
const Product = ({ productName, productImage, price, id }) => {
  const { addToCart, cartItems } = useShop();
  const isValid = cartItems[id] > 0;
  return (
    <div className="product">
      <img src={productImage} alt={productName} />
      <div className="description">
        <h3>{productName}</h3>
        <p>
          <b>{formatCurrency(price)}</b>
        </p>
      </div>
      <button
        className="addToCartBttn"
        onClick={() => addToCart(id)}
        style={{ backgroundColor: isValid && "lightgreen" }}
      >
        Add To Cart
        <span
          style={{
            fontWeight: "bolder",
            fontSize: "18px",
            marginLeft: "5px",
          }}
        >
          {isValid && cartItems[id]}
        </span>
      </button>
    </div>
  );
};

export default Product;

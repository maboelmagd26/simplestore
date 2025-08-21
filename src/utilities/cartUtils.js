import { PRODUCTS } from "../data/products";
export function formatCurrency(
  amount,
  withDecimals = false,
  currency = "USD",
  locale = "en-US"
) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: withDecimals ? 2 : 0,
    maximumFractionDigits: withDecimals ? 2 : 0,
  }).format(amount);
}
export function getInitialCartItems() {
  let cart = {};
  for (let i = 1; i < PRODUCTS.length + 1; i++) {
    cart[i] = 0;
  }
  return cart;
}
export function getItemsNumber(cart) {
  let itemsnumber = 0;
  for (const item in cart) {
    itemsnumber += cart[item];
  }
  return itemsnumber;
}
export function getTotalItemsPrice(cart) {
  let totalPrice = 0;
  for (const item in cart) {
    if (cart[item] > 0) {
      let itemInfo = PRODUCTS.find((product) => product.id === +item);
      totalPrice += itemInfo.price * cart[item];
    }
  }
  return totalPrice;
}

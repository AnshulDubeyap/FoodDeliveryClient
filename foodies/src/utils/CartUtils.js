export const calculateCartTotals = (cartItems, quantities) => {
  const subTotal = cartItems.reduce(
    (total, item) => total + item.price * quantities[item.id],
    0
  );

  const shippingCharge = subTotal > 0 ? 10 : 0;

  const tax = subTotal * 0.1;

  const total = subTotal + shippingCharge + tax;

  return { subTotal, shippingCharge, tax, total };
};

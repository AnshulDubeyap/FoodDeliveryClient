import axios from "axios";

const API_URL = "http://localhost:8080/api/orders";
const CART_URL = "http://localhost:8080/api/cart";

// Create a new order
export const createOrder = async (orderData, token) => {
  return axios.post(`${API_URL}/create`, orderData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });
};

// Verify Razorpay payment
export const verifyPayment = async (razorpayResponse, token) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
    razorpayResponse;

  return axios.post(
    `${API_URL}/verify`,
    {
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
      razorpaySignature: razorpay_signature,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );
};

// Delete a specific order
export const deleteOrder = async (orderId, token) => {
  return axios.delete(`${API_URL}/${orderId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

// Clear the user's cart
export const clearCart = async (token) => {
  return axios.delete(CART_URL, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

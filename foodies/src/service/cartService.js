import axios from "axios";

const API_URL = "http://localhost:8080/api/cart";

export const addToCart = async (foodId, token) => {
  try {
    const response = await axios.post(
      API_URL,
      { foodId },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    return response.data;
  } catch (error) {
    console.error("Add to cart error:", error.response?.data || error.message);
    throw error;
  }
};

export const removeQtyFromCart = async (foodId, token) => {
  try {
    const response = await axios.post(
      `${API_URL}/remove`, // Now /api/cart/remove
      { foodId },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    return response.data;
  } catch (error) {
    console.error(
      "Remove from cart error:",
      error.response?.data || error.message
    );
    throw error;
  }
};

export const getCartData = async (token) => {
  try {
    const response = await axios.get(API_URL, {
      // Now /api/cart
      headers: { Authorization: `Bearer ${token}` },
    });
    console.log("Cart data raw:", response.data);
    return response.data.items || {};
  } catch (error) {
    console.error("Get cart error:", error.response?.data || error.message);
    throw error;
  }
};

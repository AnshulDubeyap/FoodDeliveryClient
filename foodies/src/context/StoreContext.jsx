import { createContext, useEffect, useState } from "react";
import { fetchFoodList } from "../service/foodservice";
import {
  addToCart,
  removeQtyFromCart,
  getCartData,
} from "../service/cartService";

export const StoreContext = createContext(null);

export const StoreContextProvider = (props) => {
  const [foodList, setFoodList] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [token, setToken] = useState("");

  const increaseQuantity = async (foodId) => {
    setQuantities((prevQuantities) => ({
      ...prevQuantities,
      [foodId]: (prevQuantities[foodId] || 0) + 1,
    }));
    if (token) await addToCart(foodId, token);
  };

  const decreaseQuantity = async (foodId) => {
    if (quantities[foodId] > 0) {
      setQuantities((prevQuantities) => ({
        ...prevQuantities,
        [foodId]: prevQuantities[foodId] - 1,
      }));
      if (token) await removeQtyFromCart(foodId, token);
    }
  };

  const removeFromCart = async (foodId) => {
    setQuantities((prevQuantities) => ({
      ...prevQuantities,
      [foodId]: 0,
    }));
    if (token) {
      await removeQtyFromCart(foodId, token);
    }
  };

  const loadCartData = async (token) => {
    if (!token) {
      setQuantities({});
      return;
    }
    try {
      const data = await getCartData(token);
      console.log("Loaded cart quantities:", data);
      setQuantities(data);
    } catch (error) {
      console.error("loadCartData failed:", error);
      setQuantities({});
    }
  };

  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchFoodList();
        setFoodList(data);
      } catch (error) {
        console.error("Food list load failed:", error);
      }

      const storedToken = localStorage.getItem("token");
      if (storedToken) {
        setToken(storedToken);
        await loadCartData(storedToken);
      }
    }
    loadData();
  }, []);

  const contextValue = {
    foodList,
    quantities,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    token,
    setToken,
    loadCartData,
  };
  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;

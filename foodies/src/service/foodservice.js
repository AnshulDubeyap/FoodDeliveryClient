import axios from "axios";

const API_URL = "http://localhost:8080/api/foods";

// Fetch all food items
export const fetchFoodList = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error("Error fetching food list:", error);
    throw error;
  }
};

// Fetch a single food item by ID
export const fetchFoodData = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching food data for ID ${id}:`, error);
    throw error;
  }
};

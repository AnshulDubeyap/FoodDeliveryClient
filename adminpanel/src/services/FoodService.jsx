import axios from "axios";

const API_URL = "http://localhost:8080/api/foods";

export const addFood = async (foodData, image) => {
  const formData = new FormData();
  formData.append("food", JSON.stringify(foodData));
  formData.append("file", image);

  try {
    await axios.post(API_URL, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    console.log("Food added successfully");
  } catch (error) {
    console.error(error);
    throw new Error("Error adding food");
  }
};

export const fetchFoods = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error(error);
    throw new Error("Error fetching foods");
  }
};

export const removeFood = async (foodId) => {
  try {
    await axios.delete(`${API_URL}/${foodId}`);
    console.log("Food removed successfully");
  } catch (error) {
    console.error(error);
    throw new Error("Error removing food");
  }
};

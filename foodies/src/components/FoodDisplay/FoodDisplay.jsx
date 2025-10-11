import React, { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";
import FoodItem from "../FoodItem/FoodItem";

const FoodDisplay = ({ category, search }) => {
  const { foodList } = useContext(StoreContext);

  // filtering food based on category
  const filteredFood = foodList.filter(
    (food) =>
      (food.category === category || category === "All") &&
      food.name.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div className="container">
      <div className="row">
        {filteredFood.length > 0 ? (
          filteredFood.map((food) => {
            const sentences = food.description.split(". ");
            const truncatedDescription =
              sentences.slice(0, 3).join(". ") +
              (sentences.length > 3 ? "..." : ".");
            return (
              <FoodItem
                key={food.id}
                name={food.name}
                id={food.id}
                description={truncatedDescription}
                price={food.price}
                imageUrl={food.imageUrl}
              />
            );
          })
        ) : (
          <div className="text-center mt-4">
            <h4>No food found</h4>
          </div>
        )}
      </div>
    </div>
  );
};

export default FoodDisplay;
       
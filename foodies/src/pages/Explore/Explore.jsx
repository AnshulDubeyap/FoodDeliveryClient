import React, { useState } from "react";
import FoodDisplay from "../../components/FoodDisplay/FoodDisplay";

const Explore = () => {
  // creating state for filtered food
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  return (
    <>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="input-group mb-3">
                <select
                  className="form-select"
                  style={{ maxWidth: "150px" }}
                  onChange={(e) => setCategory(e.target.value)}
                  value={category}
                >
                  <option value="All">All</option>
                  <option value="Biryani">Biryani</option>
                  <option value="pizza">Pizza</option>
                  <option value="southIndian">South Indian</option>
                  <option value="cake">Cake</option>
                  <option value="burger">Burger</option>
                  <option value="rolls">Rolls</option>
                  <option value="northIndian">North Indian</option>
                  <option value="chinese">Chinese</option>
                  <option value="korean">Korean</option>
                  <option value="pureVeg">Pure Veg</option>
                  <option value="iceCream">Ice Cream</option>
                  <option value="kebab">Kebab</option>
                  <option value="beverages">Beverages</option>
                  <option value="salad">Salad</option>
                  <option value="italian">Italian</option>
                  <option value="japanese">Japanese</option>
                </select>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search for food"
                  onChange={(e) => setSearch(e.target.value)}
                  value={search}
                />
                <button className="btn btn-primary" type="submit">
                  <i className="bi bi-search"></i>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <FoodDisplay category={category} search={search} />
    </>
  );
};

export default Explore;

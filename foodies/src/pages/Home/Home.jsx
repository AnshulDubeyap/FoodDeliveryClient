import React from "react";
import Header from "../../components/Header/Header";
import ExploreMenu from "../../components/ExploreMenu/ExploreMenu";
import FoodDisplay from "../../components/FoodDisplay/FoodDisplay";

const Home = () => {
  // creating state for filtered food
  const [category, setCategory] = React.useState("All");
  return (
    <main className="container">
      <Header />
      <ExploreMenu setCategory={setCategory} category={category} />
      <FoodDisplay category={category} search={""} />
    </main>
  );
};

export default Home;

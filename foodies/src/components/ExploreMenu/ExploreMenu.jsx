import React, { useRef } from "react";
import { categories } from "../../assets/assets";
import "./ExploreMenu.css";

const ExploreMenu = ({ setCategory, category }) => {
  const menuRef = useRef(null);

  const scroll = (direction) => {
    if (menuRef.current) {
      menuRef.current.scrollBy({
        left: direction === "left" ? -200 : 200,
        behavior: "smooth",
      });
    }
  };

  const handleCategoryClick = (selectedCategory) => {
    setCategory((prev) =>
      prev === selectedCategory ? "All" : selectedCategory
    );
  };

  if (categories.length === 0) {
    return (
      <div className="explore-menu container py-4">
        <h2 className="m-0 mb-3">Explore our menu</h2>
        <p className="text-muted">No categories available.</p>
      </div>
    );
  }

  return (
    <div className="explore-menu container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="m-0">Explore our menu</h2>
        <div>
          <i
            className="bi bi-arrow-left-circle scroll-icon me-2"
            onClick={() => scroll("left")}
            role="button"
            tabIndex={0}
            aria-label="Scroll left"
            onKeyDown={(e) => e.key === "Enter" && scroll("left")}
          ></i>
          <i
            className="bi bi-arrow-right-circle scroll-icon"
            onClick={() => scroll("right")}
            role="button"
            tabIndex={0}
            aria-label="Scroll right"
            onKeyDown={(e) => e.key === "Enter" && scroll("right")}
          ></i>
        </div>
      </div>

      <p className="text-muted mb-4">Discover dishes from popular categories</p>

      <div
        className="explore-menu-list d-flex justify-content-around gap-4"
        ref={menuRef}
        role="list"
        aria-label="Category menu"
      >
        {categories.map((item) => (
          <div
            className="explore-menu-list-item text-center"
            key={item.category}
            role="button"
            tabIndex={0}
            aria-label={`Select ${item.category} category`}
            aria-pressed={category === item.category}
            onClick={() => handleCategoryClick(item.category)}
            onKeyDown={(e) =>
              e.key === "Enter" && handleCategoryClick(item.category)
            }
          >
            <img
              src={item.icon}
              alt={`${item.category} icon`}
              className={
                category === item.category
                  ? "rounded-circle active"
                  : "rounded-circle"
              }
              width={100}
              height={100}
            />
            <p className="mt-2">{item.category}</p>
          </div>
        ))}
      </div>

      <hr />
    </div>
  );
};

export default ExploreMenu;

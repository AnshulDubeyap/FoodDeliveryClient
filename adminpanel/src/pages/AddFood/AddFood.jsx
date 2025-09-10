import React from "react";
import { assets } from "../../assets/assets";

const AddFood = () => {
  return (
    <div className="mt-2 mx-2 ">
      <div className="row">
        <div className="card col-md-4">
          <div className="card-body">
            <h2 className="mb-4">Add Cuisine</h2>
            <form>
              <div className="mb-3">
                <label htmlFor="image" className="form-label">
                  <img src={assets[2]} alt="upload" height={38} width={78} />
                </label>
                <input
                  type="file"
                  className="form-control"
                  id="image"
                  name="image"
                  required
                  hidden
                />
              </div>

              <div className="mb-3">
                <label htmlFor="name" className="form-label">
                  Name of Cuisine
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  name="name"
                  required
                />
              </div>
              <div className="mb-3">
                <label htmlFor="description" className="form-label">
                  Description
                </label>
                <textarea
                  className="form-control"
                  id="description"
                  name="description"
                  rows="5"
                  required
                />
              </div>
              <div className="mb-3">
                <label htmlFor="category" className="form-label">
                  Category
                  <i class="bi bi-arrow-down-short me-2"></i>
                </label>
                <select
                  name="category"
                  id="category"
                  className="form-control"
                  required
                >
                  <option value="1">Biryani</option>
                  <option value="2">Pizza</option>
                  <option value="3">South Indian</option>
                  <option value="4">Cake</option>
                  <option value="5">Burger</option>
                  <option value="1">Rolls</option>
                  <option value="2">North Indian</option>
                  <option value="3">Chinese</option>
                  <option value="4">Korean</option>
                  <option value="5">Pure Veg</option>
                  <option value="1">Ice Cream</option>
                  <option value="2">Kebab</option>
                  <option value="3">Beverages</option>
                  <option value="4">Salad</option>
                  <option value="5">Italian</option>
                </select>
              </div>
              <div className="mb-3">
                <label htmlFor="price" className="form-label">
                  Price
                </label>
                <input
                  type="number"
                  className="form-control"
                  id="email"
                  name="price"
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddFood;

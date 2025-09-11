import React, { useState, useEffect } from "react";
import { assets } from "../../assets/assets";
import { addFood } from "../../services/FoodService";
import { toast } from "react-toastify";

const AddFood = () => {
  const [image, setImage] = useState(null);
  const [data, setData] = useState({
    name: "",
    price: "",
    category: "Biryani",
    description: "",
  });

  const onChangeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (!image) {
      toast.error("Please select an image");
      return;
    }

    try {
      await addFood(data, image);
      toast.success("Food added successfully");
      setData({ name: "", price: "", category: "Biryani", description: "" });
      setImage(null);
    } catch (error) {
      toast.error("Error adding food");
    }
  };

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h2 className="mb-4 text-center">Add New Cuisine</h2>

              <form onSubmit={onSubmitHandler}>
                <div className="mb-3 text-center">
                  <label htmlFor="image" className="form-label d-block">
                    <img
                      src={image ? URL.createObjectURL(image) : assets[2]}
                      alt="upload"
                      height={80}
                      width={120}
                      className="img-thumbnail"
                    />
                  </label>
                  <input
                    type="file"
                    id="image"
                    name="image"
                    hidden
                    onChange={(e) => setImage(e.target.files[0])}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="name" className="form-label">Cuisine Name</label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    name="name"
                    placeholder="Enter Cuisine Name"
                    required
                    value={data.name}
                    onChange={onChangeHandler}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="description" className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    id="description"
                    name="description"
                    rows="4"
                    placeholder="Enter Cuisine Description"
                    required
                    value={data.description}
                    onChange={onChangeHandler}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="category" className="form-label">Category</label>
                  <select
                    className="form-select"
                    id="category"
                    name="category"
                    required
                    value={data.category}
                    onChange={onChangeHandler}
                  >
                    <option value="Biryani">Biryani</option>
                    <option value="Pizza">Pizza</option>
                    <option value="South Indian">South Indian</option>
                    <option value="Cake">Cake</option>
                    <option value="Burger">Burger</option>
                    <option value="Rolls">Rolls</option>
                    <option value="North Indian">North Indian</option>
                    <option value="Chinese">Chinese</option>
                    <option value="Korean">Korean</option>
                    <option value="Pure Veg">Pure Veg</option>
                    <option value="Ice Cream">Ice Cream</option>
                    <option value="Kebab">Kebab</option>
                    <option value="Beverages">Beverages</option>
                    <option value="Salad">Salad</option>
                    <option value="Italian">Italian</option>
                    <option value="Japanese">Japanese</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label htmlFor="price" className="form-label">Price (₹)</label>
                  <input
                    type="number"
                    className="form-control"
                    id="price"
                    name="price"
                    placeholder="Enter Price"
                    required
                    value={data.price}
                    onChange={onChangeHandler}
                  />
                </div>

                <button type="submit" className="btn btn-primary w-100">
                  Add Cuisine
                </button>
              </form>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddFood;

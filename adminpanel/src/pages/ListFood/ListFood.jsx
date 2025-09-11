import React, { useState, useEffect } from "react";
import { fetchFoods, removeFood } from "../../services/FoodService";
import { toast } from "react-toastify";
import "./ListFood.css";

const ListFood = () => {
  const [list, setList] = useState([]);

  const loadFoods = async () => {
    try {
      const data = await fetchFoods();
      setList(data);
    } catch (error) {
      toast.error("Failed to load foods");
    }
  };

  const removeItem = async (id) => {
    try {
      await removeFood(id);
      toast.success("Food removed successfully");
      loadFoods();
    } catch (error) {
      toast.error("Failed to remove food");
    }
  };

  useEffect(() => {
    loadFoods();
  }, []);

  return (
    <div className="container py-5">
      <div className="card shadow-sm">
        <div className="card-body">
          <h3 className="mb-4 text-center">Food Items List</h3>

          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th scope="col">Image</th>
                  <th scope="col">Name</th>
                  <th scope="col">Category</th>
                  <th scope="col">Price (₹)</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>

              <tbody>
                {list.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center">
                      No cuisines available.
                    </td>
                  </tr>
                ) : (
                  list.map((item, index) => (
                    <tr key={index}>
                      <td>
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          height={48}
                          width={48}
                          className="img-thumbnail"
                        />
                      </td>
                      <td>{item.name}</td>
                      <td>{item.category}</td>
                      <td>&#8377;{item.price}.00</td>
                      <td>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => removeItem(item.id)}
                        >
                          <i className="bi bi-trash"></i> Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>

            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListFood;

import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { sampleDishes } from "./RestaurantMenu";
import "../styles/Restaurants.css";

const theme = {
  background: "#F7F3ED",
  accent: "#D94A38",
  text: "#292724",
  muted: "#6F6A64",
};

function DishDetails() {
  const { dishId } = useParams();
  const [quantity, setQuantity] = useState(1);

  const dish = sampleDishes.find((d) => d.id === Number(dishId));

  const handleAddToCart = () => {
    // TODO: connect to the group's cart
  };

  return (
    <section
      className="home-page py-5"
      style={{ backgroundColor: theme.background, color: theme.text }}
    >
      <div className="container">
        {!dish ? (
          <>
            <h1 className="display-5 fw-bold mb-3">Dish not found</h1>
            <Link className="btn restaurant-menu-link" to="/restaurants">
              Browse restaurants
            </Link>
          </>
        ) : (
          <>
            <Link
              to={`/restaurants/${dish.restaurantId}`}
              className="d-inline-block fw-bold text-decoration-none mb-4"
              style={{ color: theme.accent }}
            >
              ← Back to menu
            </Link>

            <div className="row g-5">
              <div className="col-12 col-md-6">
                <img
                  src={dish.imageUrl}
                  alt={dish.name}
                  className="w-100 shadow-sm"
                  style={{
                    height: "400px",
                    objectFit: "cover",
                    borderRadius: "12px",
                  }}
                />
              </div>

              <div className="col-12 col-md-6">
                <h1 className="display-5 fw-bold mb-3">{dish.name}</h1>
                <div className="mb-3">
                  <span className="badge text-bg-light me-2">
                    {dish.category}
                  </span>
                  {dish.vegetarian && (
                    <span className="badge text-bg-success">Veg</span>
                  )}
                </div>
                <p className="fs-5" style={{ color: theme.muted }}>
                  {dish.description}
                </p>
                <p className="fs-3 fw-bold" style={{ color: theme.accent }}>
                  ${dish.price.toFixed(2)}
                </p>

                <label className="form-label" htmlFor="quantity">
                  Quantity
                </label>
                <select
                  id="quantity"
                  className="form-select mb-4"
                  style={{ maxWidth: "120px" }}
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  className="btn btn-lg restaurant-menu-link"
                  onClick={handleAddToCart}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default DishDetails;
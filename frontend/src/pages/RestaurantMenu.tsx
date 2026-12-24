import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import NotFound from "./NotFound";
import "../styles/Restaurants.css";

const theme = {
  background: "#F7F3ED",
  surface: "#E8E1D8",
  accent: "#D94A38",
  text: "#292724",
  muted: "#6F6A64",
};

interface Dish {
  id: number;
  restaurantId: number;
  name: string;
  description: string;
  price: number;
  category: string;
  vegetarian: boolean;
  imageUrl: string;
}

//temp
const restaurantNames: Record<number, string> = {
  1: "Bella Italia",
  2: "The Burger Joint",
  3: "Sakura Sushi",
  4: "Green Garden",
  5: "Spice Route",
};

const sampleDishes: Dish[] = [
  { id: 1, restaurantId: 1, name: "Margherita Pizza", description: "Classic Neapolitan pizza topped with fresh mozzarella, tomato sauce, basil, and olive oil.", price: 13.99, category: "Pizza", vegetarian: true, imageUrl: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=800" },
  { id: 2, restaurantId: 1, name: "Pepperoni Pizza", description: "Wood-fired pizza topped with spicy pepperoni, mozzarella cheese, and our signature tomato sauce.", price: 15.99, category: "Pizza", vegetarian: false, imageUrl: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800" },
  { id: 3, restaurantId: 1, name: "Spaghetti Carbonara", description: "Traditional Italian pasta with creamy egg sauce, parmesan cheese, and crispy pancetta.", price: 17.99, category: "Pasta", vegetarian: false, imageUrl: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800" },
  { id: 4, restaurantId: 2, name: "Classic Cheeseburger", description: "Angus beef patty topped with melted cheddar, lettuce, tomato, pickles, and our house sauce.", price: 12.99, category: "Burgers", vegetarian: false, imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800" },
  { id: 5, restaurantId: 2, name: "BBQ Bacon Burger", description: "Grilled beef patty with crispy bacon, smoked cheddar, onion rings, and smoky BBQ sauce.", price: 15.99, category: "Burgers", vegetarian: false, imageUrl: "https://plus.unsplash.com/premium_photo-1668025335051-98c22e32cbba?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
  { id: 6, restaurantId: 2, name: "Loaded French Fries", description: "Golden crispy fries topped with melted cheddar, bacon bits, and house seasoning.", price: 6.99, category: "Sides", vegetarian: false, imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800" },
  { id: 7, restaurantId: 3, name: "Salmon Sushi Roll", description: "Fresh salmon, avocado, and cucumber wrapped in seasoned sushi rice and nori.", price: 14.99, category: "Sushi", vegetarian: false, imageUrl: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800" },
  { id: 8, restaurantId: 3, name: "California Roll", description: "A classic combination of avocado, cucumber, and imitation crab wrapped in sushi rice.", price: 11.99, category: "Sushi", vegetarian: false, imageUrl: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800" },
  { id: 9, restaurantId: 3, name: "Chicken Ramen", description: "Japanese noodle soup with tender chicken, soft-boiled egg, green onions, and rich broth.", price: 16.99, category: "Ramen", vegetarian: false, imageUrl: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800" },
  { id: 10, restaurantId: 4, name: "Garden Fresh Salad", description: "Mixed greens, cherry tomatoes, cucumber, carrots, avocado, and balsamic dressing.", price: 10.99, category: "Salads", vegetarian: true, imageUrl: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
  { id: 11, restaurantId: 4, name: "Avocado Grain Bowl", description: "A nutritious bowl of quinoa, avocado, roasted vegetables, chickpeas, and tahini dressing.", price: 13.99, category: "Bowls", vegetarian: true, imageUrl: "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=800" },
  { id: 12, restaurantId: 4, name: "Berry Smoothie", description: "Refreshing blend of strawberries, blueberries, bananas, and almond milk.", price: 6.99, category: "Drinks", vegetarian: true, imageUrl: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=800" },
  { id: 13, restaurantId: 5, name: "Chicken Tikka Masala", description: "Tender grilled chicken pieces simmered in a creamy tomato curry with aromatic Indian spices.", price: 17.99, category: "Curry", vegetarian: false, imageUrl: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800" },
  { id: 14, restaurantId: 5, name: "Vegetable Biryani", description: "Fragrant basmati rice cooked with seasonal vegetables, saffron, and traditional Indian spices.", price: 14.99, category: "Rice", vegetarian: true, imageUrl: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800" },
  { id: 15, restaurantId: 5, name: "Garlic Naan", description: "Freshly baked Indian flatbread brushed with garlic butter and fresh cilantro.", price: 3.99, category: "Sides", vegetarian: true, imageUrl: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800" },
];

function RestaurantMenu() {
  // Read the restaurant ID from the current route.
  const { restaurantId } = useParams();
  const [category, setCategory] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [vegFilter, setVegFilter] = useState("all");


  // Step 1: only this restaurant's dishes
  const restaurantDishes = sampleDishes.filter(
    (dish) => dish.restaurantId === Number(restaurantId)
  );

  const categories = Array.from(
    new Set(restaurantDishes.map((dish) => dish.category))
  );

  // Step 2: narrow down by the filter box
  const filteredDishes = restaurantDishes.filter((dish) => {
    const matchesCategory = category === "all" || dish.category === category;
    const matchesPrice = priceRange === "all" || (priceRange === "under10"
    ? dish.price < 10
    : dish.price >= 10 && dish.price <= 20);
    const matchesVeg =
      vegFilter === "all" ||
      (vegFilter === "veg" ? dish.vegetarian : !dish.vegetarian);
    return matchesCategory && matchesPrice && matchesVeg;
  });

  const clearFilters = () => {
    setCategory("all");
    setPriceRange("all");
    setVegFilter("all");
  };

  // Send missing or malformed IDs to the 404 page instead of rendering a menu.
  if (!restaurantId || !/^[1-9]\d*$/.test(restaurantId)) {
    return <NotFound />;
  }

  return (
    <section
      className="home-page py-5"
      style={{ backgroundColor: theme.background, color: theme.text }}
    >
      <div className="container">
        <p
          className="text-uppercase fw-semibold small mb-2"
          style={{ color: theme.accent, letterSpacing: "0.08em" }}
        >
          Restaurant Menu
        </p>
        <h1 className="display-5 fw-bold mb-3">
          {restaurantNames[Number(restaurantId)] ?? "Restaurant not found"}
        </h1>
        <p className="fs-5 mb-4" style={{ color: theme.muted }}>
          Pick a dish to see more details.
        </p>

        <div className="row g-4">
          <aside className="col-12 col-lg-3">
            <div
              className="card h-100 border-0 shadow-sm p-4"
              style={{ backgroundColor: theme.surface, borderRadius: "12px" }}
            >
              <h2 className="h5 fw-bold mb-3">Filters</h2>

              <label className="form-label" htmlFor="category">
                Category
              </label>
              <select
                id="category"
                className="form-select mb-3"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="all">All</option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>

              <label className="form-label" htmlFor="priceRange">
                Price
              </label>
              <select
                id="priceRange"
                className="form-select mb-3"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
              >
                <option value="all">Any price</option>
                <option value="under10">$1–10</option>
                <option value="10to20">$10–20</option>
              </select>

              <label className="form-label" htmlFor="veg">
                Veg / Non-veg
              </label>
              <select
                id="veg"
                className="form-select mb-4"
                value={vegFilter}
                onChange={(e) => setVegFilter(e.target.value)}
              >
                <option value="all">All</option>
                <option value="veg">Veg</option>
                <option value="nonveg">Non-veg</option>
              </select>

              <button
                type="button"
                className="btn restaurant-menu-link"
                onClick={clearFilters}
              >
                Clear filters
              </button>
            </div>
          </aside>

          <div className="col-12 col-lg-9 d-flex flex-column">
            {filteredDishes.length === 0 && (
              <p>No dishes match your filters.</p>
            )}

            <div className="row g-4 flex-grow-1">
              {filteredDishes.map((dish) => (
                <div className="col-12 col-md-6 col-xl-4" key={dish.id}>
                  <Link
                    to={`/dishes/${dish.id}`}
                    className="card h-100 border-0 shadow-sm text-decoration-none"
                    style={{
                      backgroundColor: theme.surface,
                      color: theme.text,
                      borderRadius: "12px",
                    }}
                  >
                    <img
                      src={dish.imageUrl}
                      alt={dish.name}
                      style={{
                        height: "180px",
                        objectFit: "cover",
                        borderRadius: "12px 12px 0 0",
                      }}
                    />
                    <div className="card-body p-3">
                      <div className="d-flex justify-content-between gap-2 mb-2">
                        <h2 className="h5 fw-bold mb-0">{dish.name}</h2>
                        <span
                          className="fw-bold"
                          style={{ color: theme.accent }}
                        >
                          ${dish.price.toFixed(2)}
                        </span>
                      </div>
                      <p className="small mb-3" style={{ color: theme.muted }}>
                        {dish.description}
                      </p>
                      <span className="badge text-bg-light me-2">
                        {dish.category}
                      </span>
                      {dish.vegetarian && (
                        <span className="badge text-bg-success">Veg</span>
                      )}
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RestaurantMenu;
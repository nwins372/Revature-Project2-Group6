import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Restaurants.css";

type Restaurant = {
  id: number;
  name: string;
  description: string;
  cuisine: string;
  rating: number;
  imageUrl: string;
  address: string;
  deliveryTime: string;
  deliveryFee: number;
};

type Dish = {
  restaurantId: number;
  price: number;
};

type SortOrder = "recommended" | "rating" | "deliveryFee" | "name";

function isSortOrder(value: string): value is SortOrder {
  return ["recommended", "rating", "deliveryFee", "name"].includes(value);
}

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

function Restaurants() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>([]);
  const [minimumRating, setMinimumRating] = useState(0);
  const [maximumDeliveryFee, setMaximumDeliveryFee] = useState(0);
  const [sortOrder, setSortOrder] = useState<SortOrder>("recommended");

  useEffect(() => {
    const controller = new AbortController();

    const loadRestaurants = async () => {
      try {
        const [restaurantsResponse, dishesResponse] = await Promise.all([
          fetch("http://localhost:3001/restaurants", { signal: controller.signal }),
          fetch("http://localhost:3001/dishes", { signal: controller.signal }),
        ]);

        if (!restaurantsResponse.ok || !dishesResponse.ok) {
          throw new Error("The restaurant data could not be loaded from the mock API.");
        }

        const restaurantRecords: Restaurant[] = await restaurantsResponse.json();
        const dishRecords: Dish[] = await dishesResponse.json();
        const availableDeliveryFee = Math.max(
          0,
          ...restaurantRecords.map((restaurant) => restaurant.deliveryFee),
        );

        setRestaurants(restaurantRecords);
        setDishes(dishRecords);
        setMaximumDeliveryFee(availableDeliveryFee);
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }
        setLoadError(
          error instanceof Error
            ? error.message
            : "An unexpected error occurred while loading restaurants.",
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    void loadRestaurants();
    return () => controller.abort();
  }, []);

  const cuisines = Array.from(
    new Set(restaurants.map((restaurant) => restaurant.cuisine)),
  ).sort();
  const maxAvailableDeliveryFee = Math.max(
    0,
    ...restaurants.map((restaurant) => restaurant.deliveryFee),
  );
  const startingPrices = new Map<number, number>();

  dishes.forEach((dish) => {
    const currentStartingPrice = startingPrices.get(dish.restaurantId);
    if (currentStartingPrice === undefined || dish.price < currentStartingPrice) {
      startingPrices.set(dish.restaurantId, dish.price);
    }
  });

  const normalizedSearch = searchTerm.trim().toLowerCase();
  const filteredRestaurants = restaurants.filter((restaurant) => {
    const matchesSearch =
      normalizedSearch.length === 0 ||
      [restaurant.name, restaurant.cuisine, restaurant.description]
        .join(" ")
        .toLowerCase()
        .includes(normalizedSearch);
    const matchesCuisine =
      selectedCuisines.length === 0 || selectedCuisines.includes(restaurant.cuisine);

    return (
      matchesSearch &&
      matchesCuisine &&
      restaurant.rating >= minimumRating &&
      restaurant.deliveryFee <= maximumDeliveryFee
    );
  });

  if (sortOrder === "rating") {
    filteredRestaurants.sort((a, b) => b.rating - a.rating);
  } else if (sortOrder === "deliveryFee") {
    filteredRestaurants.sort((a, b) => a.deliveryFee - b.deliveryFee);
  } else if (sortOrder === "name") {
    filteredRestaurants.sort((a, b) => a.name.localeCompare(b.name));
  }

  const toggleCuisine = (cuisine: string) => {
    setSelectedCuisines((currentCuisines) =>
      currentCuisines.includes(cuisine)
        ? currentCuisines.filter((selectedCuisine) => selectedCuisine !== cuisine)
        : [...currentCuisines, cuisine],
    );
  };

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedCuisines([]);
    setMinimumRating(0);
    setMaximumDeliveryFee(maxAvailableDeliveryFee);
    setSortOrder("recommended");
  };

  if (isLoading) {
    return (
      <section className="restaurants-page" aria-labelledby="restaurants-heading">
        <h1 className="restaurants-title h2 mb-3" id="restaurants-heading">
          Restaurants
        </h1>
        <p className="restaurant-loading mb-0" role="status">
          Loading restaurants…
        </p>
      </section>
    );
  }

  if (loadError) {
    return (
      <section className="restaurants-page" aria-labelledby="restaurants-heading">
        <h1 className="restaurants-title h2 mb-3" id="restaurants-heading">
          Restaurants
        </h1>
        <div className="alert restaurant-error mb-0" role="alert">
          {loadError} Start the mock API with <code>npm run api</code> from the
          frontend folder, then refresh this page.
        </div>
      </section>
    );
  }

  return (
    <section className="restaurants-page" aria-labelledby="restaurants-heading">
      <header className="restaurants-header mb-4">
        <p className="restaurants-eyebrow mb-2">Find something delicious</p>
        <h1 className="restaurants-title mb-2" id="restaurants-heading">
          Restaurants
        </h1>
        <p className="restaurants-description mb-0">
          Explore local favorites and find your next meal.
        </p>
      </header>

      <div className="row g-3 align-items-end mb-4">
        <div className="col-12 col-lg-8">
          <label className="form-label fw-semibold" htmlFor="restaurant-search">
            Search restaurants
          </label>
          <div className="input-group restaurant-search">
            <span className="input-group-text" aria-hidden="true">
              ⌕
            </span>
            <input
              className="form-control"
              id="restaurant-search"
              type="search"
              placeholder="Search by restaurant or cuisine"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>
        </div>

        <div className="col-12 col-lg-4">
          <label className="form-label fw-semibold" htmlFor="restaurant-sort">
            Sort by
          </label>
          <select
            className="form-select restaurant-control"
            id="restaurant-sort"
            value={sortOrder}
            onChange={(event) => {
              const value = event.target.value;
              if (isSortOrder(value)) {
                setSortOrder(value);
              }
            }}
          >
            <option value="recommended">Recommended</option>
            <option value="rating">Top rated</option>
            <option value="deliveryFee">Delivery fee: low to high</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>
      </div>

      <div className="row g-4">
        <aside className="col-12 col-lg-3" aria-label="Restaurant filters">
          <div className="restaurant-filter-panel">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="h5 fw-bold mb-0">Filters</h2>
              <button
                className="btn btn-link restaurant-reset p-0"
                type="button"
                onClick={resetFilters}
              >
                Reset
              </button>
            </div>

            <fieldset className="mb-4">
              <legend className="restaurant-filter-label">Cuisine</legend>
              {cuisines.map((cuisine) => {
                const count = restaurants.filter(
                  (restaurant) => restaurant.cuisine === cuisine,
                ).length;

                return (
                  <label
                    className="form-check d-flex align-items-center gap-2 mb-2"
                    key={cuisine}
                  >
                    <input
                      className="form-check-input mt-0"
                      type="checkbox"
                      checked={selectedCuisines.includes(cuisine)}
                      onChange={() => toggleCuisine(cuisine)}
                    />
                    <span className="flex-grow-1">{cuisine}</span>
                    <span className="restaurant-count-badge">{count}</span>
                  </label>
                );
              })}
            </fieldset>

            <div className="mb-4">
              <label className="restaurant-filter-label" htmlFor="minimum-rating">
                Minimum rating
              </label>
              <select
                className="form-select restaurant-control"
                id="minimum-rating"
                value={minimumRating}
                onChange={(event) => setMinimumRating(Number(event.target.value))}
              >
                <option value={0}>Any rating</option>
                <option value={4}>4.0 and up</option>
                <option value={4.5}>4.5 and up</option>
              </select>
            </div>

            <div>
              <label
                className="restaurant-filter-label d-flex justify-content-between"
                htmlFor="maximum-delivery-fee"
              >
                <span>Maximum delivery fee</span>
                <span>{currencyFormatter.format(maximumDeliveryFee)}</span>
              </label>
              <input
                className="form-range restaurant-range"
                id="maximum-delivery-fee"
                type="range"
                min={0}
                max={maxAvailableDeliveryFee}
                step={0.01}
                value={maximumDeliveryFee}
                onChange={(event) => setMaximumDeliveryFee(Number(event.target.value))}
              />
              <div className="d-flex justify-content-between restaurant-range-labels">
                <span>Free</span>
                <span>{currencyFormatter.format(maxAvailableDeliveryFee)}</span>
              </div>
            </div>
          </div>
        </aside>

        <div className="col-12 col-lg-9">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <p className="restaurant-results-count mb-0" aria-live="polite">
              Showing <strong>{filteredRestaurants.length}</strong> of{" "}
              <strong>{restaurants.length}</strong> restaurants
            </p>
          </div>

          {filteredRestaurants.length > 0 ? (
            <div className="row g-3">
              {filteredRestaurants.map((restaurant) => {
                const startingPrice = startingPrices.get(restaurant.id);

                return (
                  <div className="col-12 col-sm-6 col-xl-3" key={restaurant.id}>
                    <article className="card restaurant-card h-100 border-0 shadow-sm">
                      <img
                        className="restaurant-card-image"
                        src={restaurant.imageUrl}
                        alt={`${restaurant.name} food`}
                        loading="lazy"
                      />
                      <div className="card-body d-flex flex-column p-3">
                        <p className="restaurant-card-cuisine mb-1">{restaurant.cuisine}</p>
                        <h2 className="restaurant-card-title h5 mb-2">
                          {restaurant.name}
                        </h2>
                        <p className="restaurant-card-description mb-3">
                          {restaurant.description}
                        </p>

                        <div className="restaurant-card-meta mt-auto">
                          <div className="d-flex justify-content-between gap-2 mb-2">
                            <span className="restaurant-delivery-time">
                              <span aria-hidden="true">◷</span> {restaurant.deliveryTime}
                            </span>
                            <span
                              className="restaurant-rating"
                              aria-label={`Rated ${restaurant.rating.toFixed(1)} out of 5`}
                            >
                              <span aria-hidden="true">★</span>{" "}
                              {restaurant.rating.toFixed(1)}
                            </span>
                          </div>
                          <div className="d-flex justify-content-between gap-2 restaurant-price">
                            <span>
                              {startingPrice === undefined
                                ? "Menu pricing unavailable"
                                : `Dishes from ${currencyFormatter.format(startingPrice)}`}
                            </span>
                            <span>
                              {restaurant.deliveryFee === 0
                                ? "Free delivery"
                                : `${currencyFormatter.format(restaurant.deliveryFee)} delivery`}
                            </span>
                          </div>
                        </div>

                        <Link
                          className="btn restaurant-menu-link mt-3"
                          to={`/restaurants/${restaurant.id}`}
                        >
                          View menu <span aria-hidden="true">→</span>
                        </Link>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="restaurant-empty-state text-center p-4 p-md-5">
              <h2 className="h4 fw-bold mb-2">No restaurants found</h2>
              <p className="mb-3">
                Try changing your search or clearing some filters.
              </p>
              <button
                className="btn restaurant-menu-link"
                type="button"
                onClick={resetFilters}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Restaurants;

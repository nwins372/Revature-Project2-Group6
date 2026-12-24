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
};

type Dish = {
  restaurantId: number;
  price: number;
};

type SortOrder = "recommended" | "rating" | "name";

// Accepts only the sort options supported by the restaurant controls.
function isSortOrder(value: string): value is SortOrder {
  return ["recommended", "rating", "name"].includes(value);
}

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

// Loads restaurant data and provides search, filtering, sorting, and menu links.
function Restaurants() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCuisine, setSelectedCuisine] = useState("");
  const [minimumRating, setMinimumRating] = useState(0);
  const [sortOrder, setSortOrder] = useState<SortOrder>("recommended");

  useEffect(() => {
    // Abort pending API requests if the page unmounts before they finish.
    const controller = new AbortController();

    // Fetch restaurants and dishes together so cards can show their starting price.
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
        setRestaurants(restaurantRecords);
        setDishes(dishRecords);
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

  // Build the cuisine choices from the restaurants returned by the API.
  const cuisines = Array.from(
    new Set(restaurants.map((restaurant) => restaurant.cuisine)),
  ).sort();
  const startingPrices = new Map<number, number>();

  // Keep the lowest priced dish for each restaurant as its displayed starting price.
  dishes.forEach((dish) => {
    const currentStartingPrice = startingPrices.get(dish.restaurantId);
    if (currentStartingPrice === undefined || dish.price < currentStartingPrice) {
      startingPrices.set(dish.restaurantId, dish.price);
    }
  });

  // Match search text against each restaurant's name, cuisine, and description.
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const filteredRestaurants = restaurants.filter((restaurant) => {
    const matchesSearch =
      normalizedSearch.length === 0 ||
      [restaurant.name, restaurant.cuisine, restaurant.description]
        .join(" ")
        .toLowerCase()
        .includes(normalizedSearch);
    const matchesCuisine =
      selectedCuisine === "" || restaurant.cuisine === selectedCuisine;

    return (
      matchesSearch &&
      matchesCuisine &&
      restaurant.rating >= minimumRating
    );
  });

  // Apply the selected ordering after search and filter conditions.
  if (sortOrder === "rating") {
    filteredRestaurants.sort((a, b) => b.rating - a.rating);
  } else if (sortOrder === "name") {
    filteredRestaurants.sort((a, b) => a.name.localeCompare(b.name));
  }

  // Restore all search, cuisine, rating, and sort controls to their defaults.
  const resetFilters = () => {
    setSearchTerm("");
    setSelectedCuisine("");
    setMinimumRating(0);
    setSortOrder("recommended");
  };

  // Show a status message until both API responses have finished loading.
  if (isLoading) {
    // Loading page section keeps the page title visible while data is pending.
    return (
      <section className="restaurants-page py-5" aria-labelledby="restaurants-heading">
        {/* Container aligns the loading message with the page layout. */}
        <div className="container">
        {/* Page heading identifies the restaurant listing. */}
        <h1 className="restaurants-title h2 mb-3" id="restaurants-heading">
          Restaurants
        </h1>
        {/* Status text announces that restaurant data is loading. */}
        <p className="restaurant-loading mb-0" role="status">
          Loading restaurants…
        </p>
        </div>
      </section>
    );
  }

  // Explain the API failure and how to start the local mock server.
  if (loadError) {
    // Error page section reports why restaurant data could not be shown.
    return (
      <section className="restaurants-page py-5" aria-labelledby="restaurants-heading">
        {/* Container aligns the error message with the page layout. */}
        <div className="container">
        {/* Page heading identifies the restaurant listing. */}
        <h1 className="restaurants-title h2 mb-3" id="restaurants-heading">
          Restaurants
        </h1>
        {/* Alert displays the API error and local server instructions. */}
        <div className="alert restaurant-error mb-0" role="alert">
          {loadError} Start the mock API with <code>npm run api</code> from the
          frontend folder, then refresh this page.
        </div>
        </div>
      </section>
    );
  }

  return (
    <section className="restaurants-page py-5" aria-labelledby="restaurants-heading">
      {/* Main container holds the restaurant heading, controls, and results. */}
      <div className="container">
      {/* Header introduces the restaurant browsing page. */}
      <header className="restaurants-header mb-4">
        {/* Eyebrow text introduces the restaurant search experience. */}
        <p className="restaurants-eyebrow mb-2">Find something delicious</p>
        {/* Main heading names this page. */}
        <h1 className="restaurants-title mb-2" id="restaurants-heading">
          Restaurants
        </h1>
        {/* Short description explains what visitors can do here. */}
        <p className="restaurants-description mb-0">
          Explore local favorites and find your next meal.
        </p>
      </header>

      {/* Search row lets visitors find restaurants by text. */}
      <div className="row g-3 align-items-end mb-4">
        {/* Full-width column holds the search control. */}
        <div className="col-12">
          {/* Label gives the search input an accessible name. */}
          <label className="form-label fw-semibold" htmlFor="restaurant-search">
            Search restaurants
          </label>
          {/* Search input group combines its icon and editable search field. */}
          <div className="input-group restaurant-search">
            {/* Decorative search icon is hidden from assistive technology. */}
            <span className="input-group-text" aria-hidden="true">
              ⌕
            </span>
            {/* Search field updates the restaurant search term. */}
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
      </div>

      {/* Results row separates filter controls from restaurant cards. */}
      <div className="row g-4">
        {/* Sidebar groups the restaurant filtering controls. */}
        <aside className="col-12 col-md-3" aria-label="Restaurant filters">
          {/* Filter panel contains cuisine, sort, rating, and reset controls. */}
          <div className="restaurant-filter-panel">
            {/* Heading labels the filter panel. */}
            <h2 className="restaurant-filter-title">Filters</h2>
            {/* Cuisine selector narrows results to one cuisine. */}
            <div className="mb-4">
              <label className="restaurant-filter-label" htmlFor="restaurant-cuisine">
                Cuisine
              </label>
              {/* Cuisine options come from the loaded restaurant records. */}
              <select
                className="form-select restaurant-control"
                id="restaurant-cuisine"
                value={selectedCuisine}
                onChange={(event) => setSelectedCuisine(event.target.value)}
              >
                <option value="">All</option>
                {cuisines.map((cuisine) => (
                  <option key={cuisine} value={cuisine}>{cuisine}</option>
                ))}
              </select>
            </div>
            {/* Sort selector changes the order of matching restaurants. */}
            <div className="mb-4">
              <label className="restaurant-filter-label" htmlFor="restaurant-sort">
                Sort by
              </label>
              {/* Sort choices select recommended, rating, or name order. */}
              <select
                className="form-select restaurant-control"
                id="restaurant-sort"
                value={sortOrder}
                onChange={(event) => {
                  const value = event.target.value;
                  if (isSortOrder(value)) setSortOrder(value);
                }}
              >
                <option value="recommended">Recommended</option>
                <option value="rating">Top rated</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>
            {/* Minimum rating selector hides restaurants below the chosen score. */}
            <div className="mb-4">
              <label className="restaurant-filter-label" htmlFor="minimum-rating">
                Minimum rating
              </label>
              {/* Rating choices set the minimum restaurant score. */}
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
            {/* Reset button clears all active search and filter settings. */}
            <button
              className="btn restaurant-menu-link w-100"
              type="button"
              onClick={resetFilters}
            >
              Clear filters
            </button>
          </div>
        </aside>
        {/* Results column displays matching cards or the empty state. */}
        <div className="col-12 col-md-9">
          {/* Render matching restaurant cards or a helpful empty state. */}
          {filteredRestaurants.length > 0 ? (
            <div className="row g-3">
              {/* Card grid lays out every restaurant that matches the controls. */}
              {filteredRestaurants.map((restaurant) => {
                const startingPrice = startingPrices.get(restaurant.id);

                return (
                  <div className="col-12 col-sm-6 col-xl-4" key={restaurant.id}>
                    {/* Grid column gives each restaurant card responsive sizing. */}
                    {/* Article groups the details and menu link for one restaurant. */}
                    <article className="card restaurant-card h-100 border-0 shadow-sm">
                      {/* Restaurant food image includes a descriptive alt label. */}
                      <img
                        className="restaurant-card-image"
                        src={restaurant.imageUrl}
                        alt={`${restaurant.name} food`}
                        loading="lazy"
                      />
                      {/* Card body contains the restaurant details and actions. */}
                      <div className="card-body d-flex flex-column p-3">
                        {/* Cuisine label identifies the restaurant's food category. */}
                        <p className="restaurant-card-cuisine mb-1">{restaurant.cuisine}</p>
                        {/* Restaurant name is the card heading. */}
                        <h2 className="restaurant-card-title h5 mb-2">
                          {restaurant.name}
                        </h2>
                        {/* Description summarizes the restaurant. */}
                        <p className="restaurant-card-description mb-3">
                          {restaurant.description}
                        </p>

                        {/* Metadata area contains delivery, rating, and price details. */}
                        <div className="restaurant-card-meta mt-auto">
                          {/* Delivery time and rating share one metadata row. */}
                          <div className="d-flex justify-content-between gap-2 mb-2">
                            {/* Delivery estimate tells visitors how long orders take. */}
                            <span className="restaurant-delivery-time">
                              {/* Decorative icon identifies the delivery estimate. */}
                              <span aria-hidden="true">◷</span> {restaurant.deliveryTime}
                            </span>
                            {/* Accessible rating label announces the score out of five. */}
                            <span
                              className="restaurant-rating"
                              aria-label={`Rated ${restaurant.rating.toFixed(1)} out of 5`}
                            >
                              {/* Decorative star identifies the restaurant rating. */}
                              <span aria-hidden="true">★</span>{" "}
                              {restaurant.rating.toFixed(1)}
                            </span>
                          </div>
                          {/* Price row shows the lowest dish price or missing-price notice. */}
                          <div className="d-flex justify-content-between gap-2 restaurant-price">
                            <span>
                              {startingPrice === undefined
                                ? "Menu pricing unavailable"
                                : `Dishes from ${currencyFormatter.format(startingPrice)}`}
                            </span>
                          </div>
                        </div>

                        {/* Menu link opens this restaurant's menu details. */}
                        <Link
                          className="btn restaurant-menu-link mt-3"
                          to={`/restaurants/${restaurant.id}`}
                        >
                          View menu {/* Decorative arrow marks the menu link. */}
                          <span aria-hidden="true">→</span>
                        </Link>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="restaurant-empty-state text-center p-4 p-md-5">
              {/* Empty state explains that no restaurants match the active controls. */}
              {/* Empty-state heading summarizes the lack of matching results. */}
              <h2 className="h4 fw-bold mb-2">No restaurants found</h2>
              {/* Guidance suggests changing or clearing filters. */}
              <p className="mb-3">
                Try changing your search or clearing some filters.
              </p>
              {/* Empty-state button resets controls to show all restaurants again. */}
              <button
                className="btn restaurant-menu-link"
                type="button"
                onClick={resetFilters}
              >
                Clear filters
              </button>
            </div>
          )}
          {/* Live result count announces visible and total restaurant counts. */}
          <p className="restaurant-results-count mt-3 mb-0" aria-live="polite">
            Showing {/* Count of restaurants matching the current controls. */}
            <strong>{filteredRestaurants.length}</strong> of{" "}
            {/* Count of all restaurants loaded from the API. */}
            <strong>{restaurants.length}</strong> restaurants
          </p>
        </div>
      </div>
      </div>
    </section>
  );
}

export default Restaurants;

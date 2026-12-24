
import { Link } from "react-router-dom";
import "../styles/Home.css";

// Displays the welcome message and the main link to browse restaurants.
function Home() {
  // Main page landmark wraps the Home screen content.
  return (
    <main className="home-page py-5">
      {/* Container aligns the welcome content with the site's layout. */}
      <div className="container">
        {/* Centered section that groups the Home page introduction. */}
        <section
          className="mb-5 text-center"
          aria-labelledby="welcome-heading"
        >
          {/* Small welcome label above the main heading. */}
          <p className="home-eyebrow text-uppercase fw-semibold small mb-2">
            Welcome to FoodieHub
          </p>

          {/* Main heading that introduces the page. */}
          <h1 className="display-5 fw-bold mb-3" id="welcome-heading">
            Discover Your Next Favorite Meal
          </h1>

          {/* Supporting text describing what visitors can find. */}
          <p className="home-description fs-5 mb-4">
            Explore local restaurants, discover delicious dishes, and find
            something you'll love.
          </p>

          {/* Flex wrapper centers the primary restaurant navigation link. */}
          <div className="d-flex justify-content-center">
            {/* Link that opens the restaurant listing page. */}
              <Link
              to="/restaurants"
              className="btn btn-lg fw-semibold home-primary-link"
              >
                {/* Decorative arrow follows the restaurant link label. */}
              Explore Restaurants <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Home;

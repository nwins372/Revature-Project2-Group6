
import { Link } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  return (
    <main className="home-page py-5">
      <div className="container">
        <section
          className="mb-5 text-center"
          aria-labelledby="welcome-heading"
        >
          <p className="home-eyebrow text-uppercase fw-semibold small mb-2">
            Welcome to FoodieHub
          </p>

          <h1 className="display-5 fw-bold mb-3" id="welcome-heading">
            Discover Your Next Favorite Meal
          </h1>

          <p className="home-description fs-5 mb-4">
            Explore local restaurants, discover delicious dishes, and find
            something you'll love.
          </p>

          <div className="d-flex justify-content-center">
            <Link
              to="/restaurants"
              className="btn btn-lg fw-semibold home-primary-link"
            >
              Explore Restaurants <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Home;

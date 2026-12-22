import { Link } from "react-router-dom";

const theme = {
  background: "#F7F3ED",
  surface: "#E8E1D8",
  accent: "#D94A38",
  accentHover: "#B9362A",
  text: "#292724",
  muted: "#6F6A64",
  border: "#D5CDC3",
  white: "#FFFEFC",
};

function Home() {
  return (
    <main
      className="home-page py-5"
      style={{
        backgroundColor: theme.background,
        color: theme.text,
      }}
    >
      <div className="container">
        <section className="mb-5" aria-labelledby="welcome-heading">
          <p
            className="text-uppercase fw-semibold small mb-2"
            style={{ color: theme.accent, letterSpacing: "0.08em" }}
          >
            Welcome to FoodieHub
          </p>

          <h1 className="display-5 fw-bold mb-3" id="welcome-heading">
            Discover Your Next Favorite Meal
          </h1>

          <p className="fs-5 mb-4" style={{ color: theme.muted, maxWidth: "650px" }}>
            Explore local restaurants, discover delicious dishes, and find
            something you'll love.
          </p>

          <Link
            to="/restaurants"
            className="btn btn-lg fw-semibold"
            style={{
              backgroundColor: theme.accent,
              borderColor: theme.accent,
              color: theme.white,
              borderRadius: "10px",
            }}
          >
            Explore Restaurants <span aria-hidden="true">→</span>
          </Link>
        </section>

        <section aria-labelledby="quick-links-heading">
          <div className="mb-4">
            <h2 className="h3 fw-bold mb-2" id="quick-links-heading">
              Explore FoodieHub
            </h2>
            <p className="mb-0" style={{ color: theme.muted }}>
              Choose where you'd like to start.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-12 col-md-6">
              <Link
                to="/restaurants"
                className="card h-100 border-0 shadow-sm text-decoration-none"
                style={{
                  backgroundColor: theme.surface,
                  color: theme.text,
                  borderRadius: "12px",
                }}
              >
                <div className="card-body p-4 p-lg-5">
                  <span className="fs-1" aria-hidden="true">
                    🏪
                  </span>

                  <h3 className="h4 fw-bold mt-3 mb-2">
                    Restaurants
                  </h3>

                  <p className="mb-4" style={{ color: theme.muted }}>
                    Discover local restaurants and find your next favorite
                    place to order from.
                  </p>

                  <span className="fw-bold" style={{ color: theme.accent }}>
                    Browse restaurants <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </div>

            <div className="col-12 col-md-6">
              <Link
                to="/dishes/1"
                className="card h-100 border-0 shadow-sm text-decoration-none"
                style={{
                  backgroundColor: theme.surface,
                  color: theme.text,
                  borderRadius: "12px",
                }}
              >
                <div className="card-body p-4 p-lg-5">
                  <span className="fs-1" aria-hidden="true">
                    🍽️
                  </span>

                  <h3 className="h4 fw-bold mt-3 mb-2">
                    Dish Details
                  </h3>

                  <p className="mb-4" style={{ color: theme.muted }}>
                    Take a closer look at individual dishes before deciding
                    what you'd like to order.
                  </p>

                  <span className="fw-bold" style={{ color: theme.accent }}>
                    Explore a dish <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Home;

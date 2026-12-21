import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">
      <section
        className="rounded-4 overflow-hidden shadow-sm mb-5"
        style={{
          background:
            "linear-gradient(120deg, #fff3df 0%, #ffe0b2 55%, #ffc978 100%)",
        }}
      >
        <div className="row align-items-center g-0">
          <div className="col-lg-7 p-4 p-md-5">
            <span className="badge rounded-pill text-bg-warning mb-3">
              GOOD FOOD, DELIVERED
            </span>
            <h1 className="display-4 fw-bold mb-3">
              Your next favorite meal is just a few clicks away.
            </h1>
            <p className="lead text-body-secondary mb-4">
              Find a restaurant, explore the menu, and get something delicious
              on the way.
            </p>
            <div className="d-flex flex-wrap gap-2">
              <Link className="btn btn-dark btn-lg" to="/restaurants">
                Explore restaurants
              </Link>
              <Link className="btn btn-outline-dark btn-lg" to="/login">
                Sign in
              </Link>
            </div>
          </div>
          <div className="col-lg-5 p-4 p-md-5 text-center">
            <div
              className="bg-white bg-opacity-50 rounded-circle d-inline-flex align-items-center justify-content-center"
              style={{ width: "min(18rem, 65vw)", height: "min(18rem, 65vw)" }}
              role="img"
              aria-label="A delicious meal"
            >
              <span aria-hidden="true" style={{ fontSize: "8rem" }}>
                🍜
              </span>
            </div>
            <p className="fw-semibold mt-3 mb-0">Made for your cravings</p>
          </div>
        </div>
      </section>

      <section className="mb-5" aria-labelledby="explore-heading">
        <div className="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-3">
          <div>
            <p className="text-uppercase text-warning-emphasis fw-semibold small mb-1">
              What sounds good?
            </p>
            <h2 className="h3 fw-bold mb-0" id="explore-heading">
              Explore the food you love
            </h2>
          </div>
          <Link className="link-dark fw-semibold" to="/restaurants">
            See restaurants <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="row g-3">
          {[
            { name: "Comfort food", icon: "🍔" },
            { name: "Something fresh", icon: "🥗" },
            { name: "Pizza night", icon: "🍕" },
            { name: "A little sweet", icon: "🍰" },
          ].map((category) => (
            <div className="col-6 col-lg-3" key={category.name}>
              <Link
                className="card h-100 border-0 shadow-sm text-decoration-none text-dark"
                to="/restaurants"
              >
                <div className="card-body d-flex align-items-center gap-3">
                  <span className="fs-2" aria-hidden="true">
                    {category.icon}
                  </span>
                  <span className="fw-semibold">{category.name}</span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-5" aria-labelledby="quick-links-heading">
        <div className="mb-3">
          <p className="text-uppercase text-warning-emphasis fw-semibold small mb-1">
            Start exploring
          </p>
          <h2 className="h3 fw-bold mb-0" id="quick-links-heading">
            Find your way around
          </h2>
        </div>
        <div className="row g-3">
          <div className="col-md-4">
            <Link
              className="card h-100 border-0 shadow-sm text-decoration-none text-dark"
              to="/restaurants"
            >
              <div className="card-body p-4">
                <span className="fs-2" aria-hidden="true">
                  🏪
                </span>
                <h3 className="h5 fw-bold mt-3">Restaurants</h3>
                <p className="text-body-secondary mb-3">
                  Discover places to order from.
                </p>
                <span className="fw-semibold">
                  Browse restaurants <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          </div>
          <div className="col-md-4">
            <Link
              className="card h-100 border-0 shadow-sm text-decoration-none text-dark"
              to="/restaurants/1"
            >
              <div className="card-body p-4">
                <span className="fs-2" aria-hidden="true">
                  📖
                </span>
                <h3 className="h5 fw-bold mt-3">Restaurant menu</h3>
                <p className="text-body-secondary mb-3">
                  Open a restaurant menu and see what is cooking.
                </p>
                <span className="fw-semibold">
                  View a menu <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          </div>
          <div className="col-md-4">
            <Link
              className="card h-100 border-0 shadow-sm text-decoration-none text-dark"
              to="/dishes/1"
            >
              <div className="card-body p-4">
                <span className="fs-2" aria-hidden="true">
                  🍽️
                </span>
                <h3 className="h5 fw-bold mt-3">Dish details</h3>
                <p className="text-body-secondary mb-3">
                  Take a closer look at a dish before you order.
                </p>
                <span className="fw-semibold">
                  Explore a dish <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section
        className="rounded-4 bg-dark text-white p-4 p-md-5"
        aria-labelledby="order-heading"
      >
        <div className="row align-items-center g-4">
          <div className="col-lg">
            <p className="text-warning fw-semibold text-uppercase small mb-1">
              Good things are on the menu
            </p>
            <h2 className="h3 fw-bold mb-2" id="order-heading">
              Ready when you are.
            </h2>
            <p className="text-white-50 mb-0">
              Sign in, check your cart, or head to checkout.
            </p>
          </div>
          <div className="col-lg-auto d-flex flex-wrap gap-2">
            <Link className="btn btn-outline-light" to="/login">
              Login
            </Link>
            <Link className="btn btn-outline-light" to="/cart">
              View cart
            </Link>
            <Link className="btn btn-warning fw-semibold" to="/checkout">
              Checkout
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;

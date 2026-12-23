import { Link } from "react-router-dom";
import "../styles/NotFound.css";

function NotFound() {
  return (
    <section className="not-found-page" aria-labelledby="not-found-title">
      <div className="not-found-content">
        <svg
          className="not-found-icon"
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="20" cy="20" r="13" />
          <path d="m29.5 29.5 10 10M15 20h10M20 15v10" />
        </svg>
        <p className="not-found-code">404</p>
        <h1 className="not-found-title" id="not-found-title">
          We couldn’t find that page
        </h1>
        <p className="not-found-message">
          The restaurant, dish, or page you’re looking for may have moved or
          doesn’t exist.
        </p>
        <div className="not-found-actions">
          <Link className="btn not-found-primary" to="/restaurants">
            Browse restaurants
          </Link>
          <Link className="btn not-found-secondary" to="/">
            Go to homepage
          </Link>
        </div>
      </div>
    </section>
  );
}

export default NotFound;

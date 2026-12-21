import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark">
      <div className="container">
        <NavLink className="navbar-brand" to="/">
          Food Delivery
        </NavLink>
        <div className="navbar-nav">
          <NavLink className="nav-link" to="/restaurants">Restaurants</NavLink>
          <NavLink className="nav-link" to="/cart">Cart</NavLink>
          <NavLink className="nav-link" to="/login">Login</NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

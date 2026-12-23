import { useParams } from "react-router-dom";
import NotFound from "./NotFound";

function RestaurantMenu() {
  // Read the restaurant ID from the current route.
  const { restaurantId } = useParams();

  // Send missing or malformed IDs to the 404 page instead of rendering a menu.
  if (!restaurantId || !/^[1-9]\d*$/.test(restaurantId)) {
    return <NotFound />;
  }

  return (
    <section>
      <h1>Restaurant Menu</h1>
      <p>Restaurant ID: {restaurantId}</p>
    </section>
  );
}

export default RestaurantMenu;

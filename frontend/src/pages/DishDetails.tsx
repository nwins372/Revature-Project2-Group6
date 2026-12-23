import { useParams } from "react-router-dom";
import NotFound from "./NotFound";

function DishDetails() {
  // Read the dish ID from the current route.
  const { dishId } = useParams();

  // Send missing or malformed IDs to the 404 page instead of rendering dish details.
  if (!dishId || !/^[1-9]\d*$/.test(dishId)) {
    return <NotFound />;
  }

  return (
    <section>
      <h1>Dish Details</h1>
      <p>Dish ID: {dishId}</p>
    </section>
  );
}

export default DishDetails;

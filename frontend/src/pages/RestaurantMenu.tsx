import { useParams } from "react-router-dom";

function RestaurantMenu() {
  const { restaurantId } = useParams();
  return (
    <section>
      <h1>Restaurant Menu</h1>
      <p>Restaurant ID: {restaurantId}</p>
    </section>
  );
}

export default RestaurantMenu;

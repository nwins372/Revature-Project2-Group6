import { useParams } from "react-router-dom";

function DishDetails() {
  const { dishId } = useParams();
  return (
    <section>
      <h1>Dish Details</h1>
      <p>Dish ID: {dishId}</p>
    </section>
  );
}

export default DishDetails;

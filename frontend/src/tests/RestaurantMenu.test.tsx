import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import RestaurantMenu from "../pages/RestaurantMenu";

let mockRestaurantId = "1";

jest.mock("react-router-dom", () => ({
  useParams: () => ({ restaurantId: mockRestaurantId }),
  Link: ({ to, children }: any) => <a href={to}>{children}</a>,
}));

function renderMenu(id: number) {
  mockRestaurantId = String(id);
  render(<RestaurantMenu />);
}

function pick(label: RegExp, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
}

describe("RestaurantMenu", () => {
  test("shows only the selected restaurant's dishes", () => {
    renderMenu(3);
    expect(screen.getByText("Sakura Sushi")).toBeInTheDocument();
    expect(screen.getByText("Chicken Ramen")).toBeInTheDocument();
    expect(screen.queryByText("Margherita Pizza")).not.toBeInTheDocument();
  });

  test("filters by category", () => {
    renderMenu(1);
    pick(/category/i, "Pasta");
    expect(screen.getByText("Spaghetti Carbonara")).toBeInTheDocument();
    expect(screen.queryByText("Pepperoni Pizza")).not.toBeInTheDocument();
  });

  test("filters by price", () => {
    renderMenu(2);
    pick(/price/i, "under10");
    expect(screen.getByText("Loaded French Fries")).toBeInTheDocument();
    expect(screen.queryByText("BBQ Bacon Burger")).not.toBeInTheDocument();
  });

  test("filters by veg", () => {
    renderMenu(1);
    pick(/non-veg/i, "veg");
    expect(screen.getByText("Margherita Pizza")).toBeInTheDocument();
    expect(screen.queryByText("Pepperoni Pizza")).not.toBeInTheDocument();
  });

  test("combines filters", () => {
    renderMenu(5);
    pick(/non-veg/i, "veg");
    pick(/price/i, "under10");
    expect(screen.getByText("Garlic Naan")).toBeInTheDocument();
    expect(screen.queryByText("Vegetable Biryani")).not.toBeInTheDocument();
  });

  test("shows a message when nothing matches, then clears filters", () => {
    renderMenu(1);
    pick(/price/i, "under10");
    expect(screen.getByText(/no dishes/i)).toBeInTheDocument();

    fireEvent.click(
      screen.getAllByRole("button", { name: /clear filters/i })[0]
    );
    expect(screen.getByText("Margherita Pizza")).toBeInTheDocument();
  });

  test("links a dish to its details page", () => {
    renderMenu(3);
    expect(screen.getByRole("link", { name: /chicken ramen/i })).toHaveAttribute(
      "href",
      "/dishes/9"
    );
  });

  test("handles a restaurant that doesn't exist", () => {
    renderMenu(99);
    expect(screen.getByText("Restaurant not found")).toBeInTheDocument();
  });
});
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, jest } from "@jest/globals";
import Restaurants from "../pages/Restaurants";

// Render router links as anchors so menu destinations are testable without a router.
jest.mock("react-router-dom", () => ({
  Link: ({ to, children, ...props }: { to: string; children: React.ReactNode }) => (
    <a href={to} {...props}>{children}</a>
  ),
}));

// Provide predictable restaurant records for API and filtering tests.
const restaurantRecords = [
  {
    id: 1,
    name: "Maple & Main",
    description: "Comforting brunch favorites",
    cuisine: "American",
    rating: 4.2,
    imageUrl: "/maple.jpg",
    address: "1 Main St",
    deliveryTime: "20–30 min",
  },
  {
    id: 2,
    name: "Saffron Garden",
    description: "Fresh Indian curries",
    cuisine: "Indian",
    rating: 4.8,
    imageUrl: "/saffron.jpg",
    address: "2 Garden St",
    deliveryTime: "25–35 min",
  },
];

// Include multiple prices to verify each card displays the lowest dish price.
const dishRecords = [
  { restaurantId: 1, price: 12 },
  { restaurantId: 1, price: 8.5 },
  { restaurantId: 2, price: 14 },
];

// Mock both API endpoints with matching sample data for a successful page load.
function mockSuccessfulApi() {
  const fetchMock = jest.fn((input: RequestInfo | URL) => {
    const url = String(input);
    const body = url.endsWith("/restaurants") ? restaurantRecords : dishRecords;

    return Promise.resolve({
      ok: true,
      json: () => Promise.resolve(body),
    } as Response);
  });
  jest.spyOn(global, "fetch").mockImplementation(fetchMock);
  return fetchMock;
}

// Render the page without mounting the application's full route tree.
function renderRestaurants() {
  return render(<Restaurants />);
}

describe("Restaurants", () => {
  // Restore fetch after every test so mocks do not leak between cases.
  afterEach(() => {
    jest.restoreAllMocks();
  });

  // Keep the API promise pending to check the initial loading state.
  it("shows a loading status while restaurant data is being fetched", () => {
    jest.spyOn(global, "fetch").mockReturnValue(new Promise(() => undefined));

    renderRestaurants();

    expect(screen.getByRole("status").textContent).toContain("Loading restaurants");
  });

  // Check loaded cards, their menu destinations, and calculated starting prices.
  it("renders restaurants, ratings, menu links, and the lowest dish price", async () => {
    const fetchMock = mockSuccessfulApi();

    renderRestaurants();

    expect(await screen.findByRole("heading", { name: "Maple & Main" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Saffron Garden" })).toBeTruthy();
    expect(screen.getByText("Dishes from $8.50")).toBeTruthy();
    expect(screen.getAllByRole("link", { name: /View menu/ })[0].getAttribute("href"))
      .toBe("/restaurants/1");
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(document.querySelector(".restaurant-results-count")?.textContent).toContain(
      "Showing 2 of 2 restaurants",
    );
  });

  // Verify search, rating sort, cuisine filtering, and resetting all controls.
  it("filters and sorts restaurants, then clears the filters", async () => {
    mockSuccessfulApi();
    renderRestaurants();

    await screen.findByRole("heading", { name: "Maple & Main" });

    fireEvent.change(screen.getByRole("searchbox", { name: "Search restaurants" }), {
      target: { value: "curries" },
    });
    expect(screen.getByRole("heading", { name: "Saffron Garden" })).toBeTruthy();
    expect(screen.queryByRole("heading", { name: "Maple & Main" })).toBeNull();

    fireEvent.change(screen.getByLabelText("Search restaurants"), {
      target: { value: "" },
    });
    fireEvent.change(screen.getByLabelText("Sort by"), {
      target: { value: "rating" },
    });
    const cards = screen.getAllByRole("heading", { level: 2 });
    expect(cards[1].textContent).toContain("Saffron Garden");

    fireEvent.change(screen.getByLabelText("Cuisine"), {
      target: { value: "Indian" },
    });
    expect(document.querySelector(".restaurant-results-count")?.textContent).toContain(
      "Showing 1 of 2 restaurants",
    );

    fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
    await waitFor(() =>
      expect(document.querySelector(".restaurant-results-count")?.textContent).toContain(
        "Showing 2 of 2 restaurants",
      ),
    );
    expect(screen.getByRole("heading", { name: "Maple & Main" })).toBeTruthy();
  });

  // Confirm API failures are announced with the local server startup guidance.
  it("shows an error when the API request fails", async () => {
    jest.spyOn(global, "fetch").mockRejectedValue(new Error("API unavailable"));

    renderRestaurants();

    expect((await screen.findByRole("alert")).textContent).toContain("API unavailable");
    expect(screen.getByRole("alert").textContent).toContain("npm run api");
  });
});

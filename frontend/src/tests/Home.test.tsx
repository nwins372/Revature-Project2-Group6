import { render, screen } from "@testing-library/react";
import { describe, expect, it, jest } from "@jest/globals";
import Home from "../pages/Home";

// Replace router navigation with a normal anchor so its destination can be checked.
jest.mock("react-router-dom", () => ({
  Link: ({ to, children, ...props }: { to: string; children: React.ReactNode }) => (
    <a href={to} {...props}>{children}</a>
  ),
}));

describe("Home", () => {
  // Verify the welcome content and the primary restaurants navigation link.
  it("shows the welcome content and links to the restaurants page", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", {
        name: "Discover Your Next Favorite Meal",
      }),
    ).toBeTruthy();
    expect(screen.getByText(/Explore local restaurants/)).toBeTruthy();
    expect(
      screen.getByRole("link", { name: /Explore Restaurants/ }),
    ).toHaveProperty("href", window.location.origin + "/restaurants");
  });
});

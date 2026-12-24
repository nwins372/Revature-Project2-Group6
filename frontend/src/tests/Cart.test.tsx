// src/tests/Cart.test.tsx
import "../setupTests";
import "@testing-library/jest-dom";
import React from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Cart, { __resetCartForTests } from "../pages/Cart";

// Cart renders <Link> so it needs a Router wrapper.
function renderCart() {
  return render(
    <MemoryRouter>
      <Cart />
    </MemoryRouter>
  );
}

describe("Cart page", () => {
  beforeEach(() => {
    // Reset the module-level store between tests.
    __resetCartForTests();
  });

  // ---------- Rendering ----------
  test("renders the cart heading and each item", () => {
    renderCart();

    expect(
      screen.getByRole("heading", { name: /your cart/i })
    ).toBeInTheDocument();

    // Each initial item name should appear once.
    expect(screen.getByText("Margherita Pizza")).toBeInTheDocument();
    expect(screen.getByText("Chicken Tikka Masala")).toBeInTheDocument();
    expect(screen.getByText("Classic Cheeseburger")).toBeInTheDocument();
  });

  test("shows the restaurant name for each item", () => {
    renderCart();
    expect(screen.getByText("Bella Napoli")).toBeInTheDocument();
    expect(screen.getByText("Spice Route")).toBeInTheDocument();
    expect(screen.getByText("Burger Barn")).toBeInTheDocument();
  });

  test("calculates subtotal, delivery fee, tax, and total correctly", () => {
    renderCart();

    // initialItems: 12.99*1 + 15.49*2 + 10.99*40 = 12.99 + 30.98 + 439.60 = 483.57
    // delivery 2.99, tax 8% = 38.6856 -> toFixed(2) = 38.69
    // total = 483.57 + 2.99 + 38.69 = 525.25
    expect(screen.getByText("$483.57")).toBeInTheDocument();
    expect(screen.getByText("$2.99")).toBeInTheDocument();
    expect(screen.getByText("$38.69")).toBeInTheDocument();
    expect(screen.getByText("$525.25")).toBeInTheDocument();
  });

  // ---------- Quantity controls ----------
  test("increasing quantity updates the displayed quantity and totals", async () => {
    const user = userEvent.setup();
    renderCart();

    // Grab the "increase" button for Margherita Pizza.
    const incBtn = screen.getByRole("button", {
      name: /increase quantity of margherita pizza/i,
    });

    await user.click(incBtn);

    // Margherita Pizza quantity was 1, now 2.
    // Look within the item's row for the "2" quantity indicator.
    const pizzaName = screen.getByText("Margherita Pizza");
    const card = pizzaName.closest(".card") as HTMLElement;
    expect(within(card).getByText("2")).toBeInTheDocument();

    // Subtotal should increase by 12.99 -> 483.57 + 12.99 = 496.56
    expect(screen.getByText("$496.56")).toBeInTheDocument();
  });

  test("decreasing quantity to zero removes the item", async () => {
    const user = userEvent.setup();
    renderCart();

    // Margherita Pizza starts at quantity 1.
    const decBtn = screen.getByRole("button", {
      name: /decrease quantity of margherita pizza/i,
    });

    await user.click(decBtn);

    // Item should be gone.
    expect(screen.queryByText("Margherita Pizza")).not.toBeInTheDocument();

    // Subtotal should now equal 15.49*2 + 10.99*40 = 470.58
    expect(screen.getByText("$470.58")).toBeInTheDocument();
  });

  test("removing an item via the trash button removes it from the cart", async () => {
    const user = userEvent.setup();
    renderCart();

    const removeBtn = screen.getByRole("button", {
      name: /remove margherita pizza from cart/i,
    });
    await user.click(removeBtn);

    expect(screen.queryByText("Margherita Pizza")).not.toBeInTheDocument();
  });

  // ---------- Clear cart ----------
  test("Clear Cart empties the cart when the confirm dialog is accepted", async () => {
    const user = userEvent.setup();
    // jsdom does not implement window.confirm by default.
    // Mock it to return true.
    const confirmSpy = jest.spyOn(window, "confirm").mockReturnValue(true);

    renderCart();

    await user.click(screen.getByRole("button", { name: /clear cart/i }));

    expect(confirmSpy).toHaveBeenCalled();
    // Empty state should render.
    expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();

    confirmSpy.mockRestore();
  });

  test("Clear Cart keeps items when the confirm dialog is cancelled", async () => {
    const user = userEvent.setup();
    const confirmSpy = jest.spyOn(window, "confirm").mockReturnValue(false);

    renderCart();

    await user.click(screen.getByRole("button", { name: /clear cart/i }));

    expect(screen.queryByText(/your cart is empty/i)).not.toBeInTheDocument();
    expect(screen.getByText("Margherita Pizza")).toBeInTheDocument();

    confirmSpy.mockRestore();
  });


  // ---------- Navigation ----------
  test("renders a link to /checkout", () => {
    renderCart();
    const link = screen.getByRole("link", { name: /proceed to checkout/i });
    expect(link).toHaveAttribute("href", "/checkout");
  });

  test("renders a link to /restaurants", () => {
    renderCart();
    const link = screen.getByRole("link", { name: /continue shopping/i });
    expect(link).toHaveAttribute("href", "/restaurants");
  });
});

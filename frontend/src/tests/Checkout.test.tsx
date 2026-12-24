// src/tests/Checkout.test.tsx
import "../setupTests";
import "@testing-library/jest-dom";
import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Checkout from "../pages/Checkout";
import { __resetCartForTests, __setCartForTests } from "../pages/Cart";

// Render Checkout with a route so navigation on submit can be observed.
function renderCheckout() {
  return render(
    <MemoryRouter initialEntries={["/checkout"]}>
      <Routes>
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/" element={<div>Home Page</div>} />
      </Routes>
    </MemoryRouter>
  );
}

describe("Checkout page", () => {
  beforeEach(() => {
    __resetCartForTests();
  });

  // ---------- Rendering ----------
  test("renders the Checkout heading and delivery form", () => {
    renderCheckout();
    expect(screen.getByRole("heading", { name: /^checkout$/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/phone number/i)).toBeInTheDocument();
  });

  test("renders the order summary items and totals", () => {
    renderCheckout();

    // Summary should list each cart item name.
    expect(screen.getByText(/margherita pizza/i)).toBeInTheDocument();
    expect(screen.getByText(/chicken tikka masala/i)).toBeInTheDocument();
    expect(screen.getByText(/classic cheeseburger/i)).toBeInTheDocument();

    // Totals: same numbers as Cart's initial state.
    expect(screen.getByText("$483.57")).toBeInTheDocument();
    expect(screen.getByText("$525.25")).toBeInTheDocument();
  });

  // ---------- Validation ----------
  test("shows validation errors when submitting an empty form", async () => {
    const user = userEvent.setup();
    renderCheckout();

    await user.click(screen.getByRole("button", { name: /place order/i }));

    expect(screen.getByText(/full name is required/i)).toBeInTheDocument();
    expect(screen.getByText(/email is required/i)).toBeInTheDocument();
    expect(screen.getByText(/phone number is required/i)).toBeInTheDocument();
    expect(screen.getByText(/city is required/i)).toBeInTheDocument();
    expect(screen.getByText(/state is required/i)).toBeInTheDocument();
    expect(screen.getByText(/postal code is required/i)).toBeInTheDocument();
    expect(screen.getByText(/address is required/i)).toBeInTheDocument();
    // Card fields are shown by default (paymentMethod = "card"),
    // so their errors should also appear.
    expect(screen.getByText(/name on card is required/i)).toBeInTheDocument();
    expect(screen.getByText(/card number is required/i)).toBeInTheDocument();
    expect(screen.getByText(/expiry date is required/i)).toBeInTheDocument();
    expect(screen.getByText(/cvc is required/i)).toBeInTheDocument();
  });

  test("rejects an invalid email", async () => {
    const user = userEvent.setup();
    renderCheckout();

    await user.type(screen.getByLabelText(/email/i), "not-an-email");
    await user.click(screen.getByRole("button", { name: /place order/i }));

    expect(screen.getByText(/enter a valid email address/i)).toBeInTheDocument();
  });

  test("rejects an invalid phone number", async () => {
    const user = userEvent.setup();
    renderCheckout();

    await user.type(screen.getByLabelText(/phone number/i), "abc");
    await user.click(screen.getByRole("button", { name: /place order/i }));

    expect(
      screen.getByText(/enter a valid phone number/i)
    ).toBeInTheDocument();
  });

  // ---------- Payment method toggle ----------
  test("shows card fields when Card is selected and hides them for Cash", async () => {
    const user = userEvent.setup();
    renderCheckout();

    // Card selected by default → card fields visible.
    expect(screen.getByLabelText(/card number/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/cvc/i)).toBeInTheDocument();

    // Switch to Cash.
    await user.click(screen.getByLabelText(/cash on delivery/i));

    expect(screen.queryByLabelText(/card number/i)).not.toBeInTheDocument();
    expect(screen.queryByLabelText(/cvc/i)).not.toBeInTheDocument();
    // Cash message should appear.
    expect(
      screen.getByText(/pay the driver in cash/i)
    ).toBeInTheDocument();
  });

  test("switching back to Card re-shows card fields", async () => {
    const user = userEvent.setup();
    renderCheckout();

    await user.click(screen.getByLabelText(/cash on delivery/i));
    expect(screen.queryByLabelText(/card number/i)).not.toBeInTheDocument();

    await user.click(screen.getByLabelText(/credit \/ debit card/i));
    expect(screen.getByLabelText(/card number/i)).toBeInTheDocument();
  });

  // ---------- Card-specific validation ----------
  test("rejects an invalid card number", async () => {
    const user = userEvent.setup();
    renderCheckout();

    await user.type(screen.getByLabelText(/card number/i), "1234");
    await user.click(screen.getByRole("button", { name: /place order/i }));

    expect(
      screen.getByText(/enter a valid card number/i)
    ).toBeInTheDocument();
  });

  test("rejects an expired card", async () => {
    const user = userEvent.setup();
    renderCheckout();

    // Expiry in the past.
    await user.type(screen.getByLabelText(/expiry/i), "01/20");
    await user.click(screen.getByRole("button", { name: /place order/i }));

    expect(screen.getByText(/card has expired/i)).toBeInTheDocument();
  });

  test("rejects an invalid CVC", async () => {
    const user = userEvent.setup();
    renderCheckout();

    await user.type(screen.getByLabelText(/cvc/i), "12");
    await user.click(screen.getByRole("button", { name: /place order/i }));

    expect(screen.getByText(/cvc must be 3–4 digits/i)).toBeInTheDocument();
  });

  // ---------- Successful submit ----------
  test("submitting a valid form navigates to / on success", async () => {
    const user = userEvent.setup();
    renderCheckout();

    // Fill delivery fields.
    await user.type(screen.getByLabelText(/full name/i), "Jane Doe");
    await user.type(screen.getByLabelText(/email/i), "jane@example.com");
    await user.type(screen.getByLabelText(/phone number/i), "5551234567");
    await user.type(screen.getByLabelText(/city/i), "Testville");
    await user.type(screen.getByLabelText(/state/i), "TS");
    await user.type(screen.getByLabelText(/postal code/i), "12345");
    await user.type(screen.getByLabelText(/street address/i), "123 Main St");

    // Fill card fields.
    await user.type(screen.getByLabelText(/name on card/i), "Jane Doe");
    await user.type(screen.getByLabelText(/card number/i), "1234567890123456");
    await user.type(screen.getByLabelText(/expiry/i), "12/30");
    await user.type(screen.getByLabelText(/cvc/i), "123");

    // Stub setTimeout so the 1.2s "Placing Order…" resolves immediately.
    // (Using jest fake timers is an alternative; spying on setTimeout
    // avoids pulling fake timers into other tests.)
    jest.useFakeTimers();
    const userWithTimers = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

    // Re-render with timers — but we already typed; keep it simple by
    // invoking submit after enabling fake timers.
    // Simpler approach: don't bother with timers; just click and use
    // findByText with a timeout.

    jest.useRealTimers();

    await user.click(screen.getByRole("button", { name: /place order/i }));

    // After the 1.2s timeout, the page navigates and the Home Page stub renders.
    await waitFor(
      () => {
        expect(screen.getByText("Home Page")).toBeInTheDocument();
      },
      { timeout: 2000 }
    );

    // Silence unused-var lint for userWithTimers if not used above.
    void userWithTimers;
  });

  // ---------- Empty cart ----------
  test("shows empty-cart message and disables submit when cart is empty", () => {
    __setCartForTests([]);
    renderCheckout();

    expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
    const placeOrder = screen.getByRole("button", { name: /place order/i });
    expect(placeOrder).toBeDisabled();
  });
});

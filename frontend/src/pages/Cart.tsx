// src/pages/Cart.tsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// ---------- Theme (matches Home.tsx) ----------
const theme = {
  background: "#F7F3ED",
  surface: "#E8E1D8",
  accent: "#D94A38",
  accentHover: "#B9362A",
  text: "#292724",
  muted: "#6F6A64",
  border: "#D5CDC3",
  white: "#FFFEFC",
};

// ---------- Types ----------
export interface CartItem {
  id: number;
  dishId: number;
  name: string;
  description: string;
  price: number;
  quantity: number;
  image: string;
  restaurantName: string;
}

// ---------- Initial mock data ----------
// Seeds the shared store below. Replace with CartContext later.
const initialCartItems: CartItem[] = [
  {
    id: 1,
    dishId: 101,
    name: "Margherita Pizza",
    description: "San Marzano tomato, fresh mozzarella, basil",
    price: 12.99,
    quantity: 1,
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop",
    restaurantName: "Bella Napoli",
  },
  {
    id: 2,
    dishId: 205,
    name: "Chicken Tikka Masala",
    description: "Creamy tomato sauce, aromatic spices, basmati rice",
    price: 15.49,
    quantity: 2,
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop",
    restaurantName: "Spice Route",
  },
  {
    id: 3,
    dishId: 310,
    name: "Classic Cheeseburger",
    description: "Angus beef, cheddar, lettuce, tomato, house sauce",
    price: 10.99,
    quantity: 40,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
    restaurantName: "Burger Barn",
  },
];

// ---------- Shared totals helper ----------
// Both Cart.tsx and Checkout.tsx use this, so totals can't drift.
export const DELIVERY_FEE = 2.99;
export const TAX_RATE = 0.08;

export function calculateTotals(items: CartItem[]) {
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const deliveryFee = items.length > 0 ? DELIVERY_FEE : 0;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + deliveryFee + tax;
  return { subtotal, deliveryFee, tax, total };
}

// ---------- Module-level cart store (shared live state) ----------
// A tiny pub/sub so Cart.tsx and Checkout.tsx share the SAME live cart
// without a context, provider, or edits to App.tsx.
// When CartContext lands later, delete this block and replace it with
// `useContext(CartContext)` — the pages' code won't change.
type Listener = () => void;

let currentItems: CartItem[] = initialCartItems;
const listeners = new Set<Listener>();

export function setCartItems(next: CartItem[]) {
  currentItems = next;
  listeners.forEach((l) => l());
}

function subscribeCart(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

// Hook used by any page that wants to read the live cart.
export function useSharedCart(): CartItem[] {
  const [items, setItems] = useState<CartItem[]>(currentItems);

  useEffect(() => {
    // Re-sync on mount in case the store changed while this page was unmounted.
    setItems([...currentItems]);
    const unsub = subscribeCart(() => setItems([...currentItems]));
    return unsub;
  }, []);

  return items;
}

// ---------- Full-bleed page wrapper ----------
const fullBleedStyle: React.CSSProperties = {
  width: "100vw",
  marginLeft: "calc(50% - 50vw)",
  marginTop: "-1.5rem",
  marginBottom: "-1.5rem",
  paddingTop: "1.5rem",
  paddingBottom: "1.5rem",
  minHeight: "calc(100vh - 3.5rem)",
};

// ---------- Component ----------
const Cart: React.FC = () => {
  // Read the live shared cart — updates whenever any page mutates it.
  const items = useSharedCart();

  // ----- Handlers (mock logic – replace with CartContext/API calls) -----
  const handleIncrease = (id: number) => {
    setCartItems(
      currentItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const handleDecrease = (id: number) => {
    setCartItems(
      currentItems
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemove = (id: number) => {
    setCartItems(currentItems.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    if (window.confirm("Remove all items from your cart?")) {
      setCartItems([]);
    }
  };

  // ----- Derived values -----
  const { subtotal, deliveryFee, tax, total } = calculateTotals(items);

  // ----- Empty state -----
  if (items.length === 0) {
    return (
      <div
        style={{
          ...fullBleedStyle,
          backgroundColor: theme.background,
          color: theme.text,
        }}
      >
        <div className="container">
          <div className="text-center py-5">
            <div
              className="d-inline-flex align-items-center justify-content-center rounded-circle mb-4"
              style={{ width: 80, height: 80, backgroundColor: theme.surface }}
            >
              <span style={{ fontSize: 36 }} role="img" aria-label="empty cart">
                🛒
              </span>
            </div>
            <h2 className="fw-bold mb-2" style={{ color: theme.text }}>
              Your cart is empty
            </h2>
            <p className="mb-1" style={{ color: theme.muted }}>
              Looks like you haven't added any dishes yet.
            </p>
            <p className="mb-4 small" style={{ color: theme.muted }}>
              Browse restaurants to add dishes to your cart.
            </p>
            <Link
              to="/restaurants"
              className="btn fw-semibold px-4 py-2"
              style={{
                backgroundColor: theme.accent,
                color: theme.white,
                borderRadius: 10,
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.backgroundColor = theme.accentHover)
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.backgroundColor = theme.accent)
              }
            >
              Explore Restaurants
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ----- Main cart -----
  return (
    <div
      style={{
        ...fullBleedStyle,
        backgroundColor: theme.background,
        color: theme.text,
      }}
    >
      <div className="container">
        {/* Page heading + clear cart action */}
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center mb-4 gap-2">
          <h1
            className="fw-bold mb-0"
            style={{ color: theme.text, fontSize: "1.75rem" }}
          >
            Your Cart
          </h1>
          <button
            type="button"
            className="btn btn-link text-decoration-none p-0 fw-semibold"
            style={{ color: theme.muted }}
            onClick={handleClearCart}
            onMouseOver={(e) => (e.currentTarget.style.color = theme.accentHover)}
            onMouseOut={(e) => (e.currentTarget.style.color = theme.muted)}
          >
            Clear Cart
          </button>
        </div>

        <div className="row g-4">
          {/* ---------- Left column: cart items ---------- */}
          <div className="col-lg-8">
            <div className="d-flex flex-column gap-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="card border-0 shadow-sm"
                  style={{ backgroundColor: theme.surface, borderRadius: 12 }}
                >
                  <div className="card-body p-3">
                    <div className="row g-3 align-items-center">
                      <div className="col-3 col-sm-2">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="img-fluid rounded"
                          style={{
                            width: "100%",
                            height: 90,
                            objectFit: "cover",
                            borderRadius: 10,
                          }}
                        />
                      </div>

                      <div className="col-9 col-sm-6">
                        <h6
                          className="fw-bold mb-1"
                          style={{ color: theme.text }}
                        >
                          {item.name}
                        </h6>
                        <p
                          className="mb-1 small d-none d-sm-block"
                          style={{ color: theme.muted }}
                        >
                          {item.description}
                        </p>
                        <span
                          className="d-inline-block small fw-semibold px-2 py-1 mb-1"
                          style={{
                            backgroundColor: theme.white,
                            color: theme.muted,
                            borderRadius: 6,
                          }}
                        >
                          {item.restaurantName}
                        </span>

                        <div className="d-flex flex-wrap align-items-baseline gap-2 mt-1">
                          <span
                            className="fw-semibold"
                            style={{ color: theme.text }}
                          >
                            ${item.price.toFixed(2)}
                          </span>
                          {item.quantity > 1 && (
                            <span className="small" style={{ color: theme.muted }}>
                              × {item.quantity} ={" "}
                              <span
                                className="fw-semibold"
                                style={{ color: theme.text }}
                              >
                                ${(item.price * item.quantity).toFixed(2)}
                              </span>
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="col-12 col-sm-4">
                        <div className="d-flex align-items-center justify-content-between justify-content-sm-end gap-3">
                          <div
                            className="d-inline-flex align-items-center border"
                            style={{
                              borderColor: theme.border,
                              borderRadius: 10,
                              backgroundColor: theme.background,
                              overflow: "hidden",
                            }}
                          >
                            <button
                              type="button"
                              className="btn btn-sm border-0 fw-bold px-2"
                              style={{ color: theme.text }}
                              onClick={() => handleDecrease(item.id)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              onMouseOver={(e) =>
                                (e.currentTarget.style.color = theme.accent)
                              }
                              onMouseOut={(e) =>
                                (e.currentTarget.style.color = theme.text)
                              }
                            >
                              −
                            </button>
                            <span
                              className="px-2 fw-semibold"
                              style={{
                                color: theme.text,
                                minWidth: 28,
                                textAlign: "center",
                              }}
                            >
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              className="btn btn-sm border-0 fw-bold px-2"
                              style={{ color: theme.text }}
                              onClick={() => handleIncrease(item.id)}
                              aria-label={`Increase quantity of ${item.name}`}
                              onMouseOver={(e) =>
                                (e.currentTarget.style.color = theme.accent)
                              }
                              onMouseOut={(e) =>
                                (e.currentTarget.style.color = theme.text)
                              }
                            >
                              +
                            </button>
                          </div>

                          <button
                            type="button"
                            className="btn btn-sm border-0"
                            style={{ color: theme.accentHover }}
                            onClick={() => handleRemove(item.id)}
                            aria-label={`Remove ${item.name} from cart`}
                            title="Remove item"
                          >
                            🗑
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3">
              <Link
                to="/restaurants"
                className="text-decoration-none fw-semibold"
                style={{ color: theme.accent }}
              >
                ← Continue shopping
              </Link>
            </div>
          </div>

          {/* ---------- Right column: order summary ---------- */}
          <div className="col-lg-4">
            <div
              className="card border-0 shadow sticky-top"
              style={{
                backgroundColor: theme.surface,
                borderRadius: 12,
                top: 88,
              }}
            >
              <div
                className="px-4 py-3"
                style={{
                  borderBottom: `1px solid ${theme.border}`,
                }}
              >
                <h5 className="fw-bold mb-0" style={{ color: theme.text }}>
                  Order Summary
                </h5>
              </div>

              <div className="card-body p-4">
                <div
                  className="d-flex justify-content-between py-1 small"
                  style={{ color: theme.muted }}
                >
                  <span>Subtotal</span>
                  <span className="fw-semibold" style={{ color: theme.text }}>
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <div
                  className="d-flex justify-content-between py-1 small"
                  style={{ color: theme.muted }}
                >
                  <span>Delivery Fee</span>
                  <span className="fw-semibold" style={{ color: theme.text }}>
                    ${deliveryFee.toFixed(2)}
                  </span>
                </div>
                <div
                  className="d-flex justify-content-between py-1 small"
                  style={{ color: theme.muted }}
                >
                  <span>Tax (8%)</span>
                  <span className="fw-semibold" style={{ color: theme.text }}>
                    ${tax.toFixed(2)}
                  </span>
                </div>

                <hr style={{ borderColor: theme.border }} />

                <div className="d-flex justify-content-between mb-4">
                  <span className="fw-bold" style={{ color: theme.text }}>
                    Total
                  </span>
                  <span className="fw-bold fs-5" style={{ color: theme.text }}>
                    ${total.toFixed(2)}
                  </span>
                </div>

                <p
                  className="text-center small mb-2"
                  style={{ color: theme.muted }}
                >
                  You'll need to be logged in to checkout.
                </p>

                <Link
                  to="/checkout"
                  className="btn w-100 fw-semibold py-2"
                  style={{
                    backgroundColor: theme.accent,
                    color: theme.white,
                    borderRadius: 10,
                  }}
                  onMouseOver={(e) =>
                    (e.currentTarget.style.backgroundColor = theme.accentHover)
                  }
                  onMouseOut={(e) =>
                    (e.currentTarget.style.backgroundColor = theme.accent)
                  }
                >
                  Proceed to Checkout
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

export function __resetCartForTests() {
  currentItems = initialCartItems;
  listeners.forEach((l) => l());
}

export function __setCartForTests(items: CartItem[]) {
  currentItems = items;
  listeners.forEach((l) => l());
}

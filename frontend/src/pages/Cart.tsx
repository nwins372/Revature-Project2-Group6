// src/pages/Cart.tsx
import React, { useState } from "react";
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
interface CartItem {
  id: number;
  dishId: number;
  name: string;
  description: string;
  price: number;
  quantity: number;
  image: string;
  restaurantName: string;
}

// ---------- Mock data (replace with CartContext later) ----------
const initialItems: CartItem[] = [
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

// ---------- Full-bleed page wrapper ----------
// App.tsx wraps every route in <main className="container py-4">.
// These styles pull the page out to the full viewport so theme.background
// fills the screen, without touching App.tsx or global.css.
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
  const [items, setItems] = useState<CartItem[]>(initialItems);

  // ----- Handlers (mock logic – replace with CartContext/API calls) -----
  const handleIncrease = (id: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const handleDecrease = (id: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemove = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    if (window.confirm("Remove all items from your cart?")) {
      setItems([]);
    }
  };

  // ----- Derived values -----
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const deliveryFee = items.length > 0 ? 2.99 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + deliveryFee + tax;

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
          {/* Secondary action: muted by default, accent on hover, so it
              doesn't compete with the primary checkout button. */}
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
                      {/* Thumbnail: larger on desktop, smaller on mobile */}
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

                      {/* Name, description, restaurant chip, unit price, line total */}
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
                        {/* Restaurant as a small chip instead of bare text */}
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

                        {/* Unit price and line total grouped together */}
                        <div
                          className="d-flex flex-wrap align-items-baseline gap-2 mt-1"
                        >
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

                      {/* Quantity stepper + remove, aligned right */}
                      <div className="col-12 col-sm-4">
                        <div className="d-flex align-items-center justify-content-between justify-content-sm-end gap-3">
                          {/* Stepper: background fill + border instead of pure white,
                              accent-colored +/− on hover */}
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
            {/* Summary card: slightly stronger shadow and a header strip so
                it reads as the "checkout" panel, not just another item card. */}
            <div
              className="card border-0 shadow sticky-top"
              style={{
                backgroundColor: theme.surface,
                borderRadius: 12,
                top: 88,
              }}
            >
              {/* Header strip with bottom divider */}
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
                {/* Fee breakdown: tightened spacing using py-1 per row */}
                <div className="d-flex justify-content-between py-1 small" style={{ color: theme.muted }}>
                  <span>Subtotal</span>
                  <span className="fw-semibold" style={{ color: theme.text }}>
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="d-flex justify-content-between py-1 small" style={{ color: theme.muted }}>
                  <span>Delivery Fee</span>
                  <span className="fw-semibold" style={{ color: theme.text }}>
                    ${deliveryFee.toFixed(2)}
                  </span>
                </div>
                <div className="d-flex justify-content-between py-1 small" style={{ color: theme.muted }}>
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

                {/* Login precondition shown ABOVE the button */}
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
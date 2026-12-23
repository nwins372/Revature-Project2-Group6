// src/pages/Checkout.tsx
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";

// ---------- Theme (matches Home.tsx, Cart.tsx) ----------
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

// ---------- Form values type ----------
// Keys mirror the input `name` attributes below. RHF uses this type
// to infer the shape of the form and the names of the fields.
interface CheckoutForm {
  fullName: string;
  email: string;
  phone: string;
  addressLine: string;
  city: string;
  state: string;
  postalCode: string;
  deliveryNotes: string;
  paymentMethod: "card" | "cash";
  cardName: string;
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
}

// ---------- Mock cart summary (replace with CartContext later) ----------
const mockCart = {
  items: [
    { id: 1, name: "Margherita Pizza", quantity: 1, price: 12.99 },
    { id: 2, name: "Chicken Tikka Masala", quantity: 2, price: 15.49 },
    { id: 3, name: "Classic Cheeseburger", quantity: 1, price: 10.99 },
  ],
};

// ---------- Full-bleed override (same as Cart.tsx) ----------
// App.tsx wraps every route in <main className="container py-4">.
// These styles pull this page out to the full viewport width so the
// theme.background fills the screen, without touching App.tsx or global.css.
const fullBleedStyle: React.CSSProperties = {
  width: "100vw",
  marginLeft: "calc(50% - 50vw)",
  marginTop: "-1.5rem",
  marginBottom: "-1.5rem",
  paddingTop: "1.5rem",
  paddingBottom: "1.5rem",
  minHeight: "calc(100vh - 3.5rem)",
};

// ---------- Shared input styling ----------
const inputStyle: React.CSSProperties = {
  backgroundColor: theme.white,
  color: theme.text,
  borderColor: theme.border,
  borderRadius: 10,
};

// ---------- Component ----------
const Checkout: React.FC = () => {
  const navigate = useNavigate();

  // Tracks the "Placing Order…" loading state on the submit button.
  // (Not part of the form values, so it stays in useState.)
  const [placingOrder, setPlacingOrder] = useState(false);

  // useForm gives us:
  //   register  → wires an input into RHF (name, ref, onChange, onBlur)
  //   handleSubmit → wraps our submit handler; only runs it if validation passes
  //   formState.errors → per-field error messages
  //   watch → subscribe to a field's value (used for the payment method toggle)
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CheckoutForm>({
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      addressLine: "",
      city: "",
      state: "",
      postalCode: "",
      deliveryNotes: "",
      paymentMethod: "card",
      cardName: "",
      cardNumber: "",
      cardExpiry: "",
      cardCvc: "",
    },
  });

  // Watch the payment method so we can show/hide the card fields.
  const paymentMethod = watch("paymentMethod");

  // ----- Derived totals (same logic as Cart.tsx) -----
  const subtotal = mockCart.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const deliveryFee = mockCart.items.length > 0 ? 2.99 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + deliveryFee + tax;

  // ----- Submit handler -----
  // Only runs if all `register` validation rules pass.
  const onSubmit = (data: CheckoutForm) => {
    // Simulate placing the order (replace with POST /api/orders later).
    // `data` contains all form values, ready to send.
    console.log("Order submitted:", data, mockCart.items);

    setPlacingOrder(true);
    setTimeout(() => {
      setPlacingOrder(false);
      navigate("/");
    }, 1200);
  };

  // Helper: small red error text under a field.
  const FieldError: React.FC<{ message?: string }> = ({ message }) =>
    message ? (
      <div className="small mt-1" style={{ color: theme.accent }} role="alert">
        {message}
      </div>
    ) : null;

  // Shared style for the payment radio cards.
  const radioCardStyle = (selected: boolean): React.CSSProperties => ({
    border: `1px solid ${selected ? theme.accent : theme.border}`,
    borderRadius: 10,
    backgroundColor: selected ? theme.white : "transparent",
    cursor: "pointer",
  });

  return (
    <div
      style={{
        ...fullBleedStyle,
        backgroundColor: theme.background,
        color: theme.text,
      }}
    >
      <div className="container">
        {/* Page heading */}
        <div className="mb-4">
          <h1 className="fw-bold mb-1" style={{ fontSize: "1.75rem" }}>
            Checkout
          </h1>
          <p className="mb-0" style={{ color: theme.muted }}>
            Confirm your delivery details and payment method to place your order.
          </p>
        </div>

        {/* noValidate disables the browser's built-in validation bubbles
            so RHF's messages are the ones shown. */}
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="row g-4">
            {/* ---------- Left column: delivery + payment ---------- */}
            <div className="col-lg-8">
              {/* Delivery details card */}
              <section
                className="card border-0 shadow-sm mb-4"
                style={{ backgroundColor: theme.surface, borderRadius: 12 }}
                aria-labelledby="delivery-heading"
              >
                <div className="card-body p-4">
                  <h2 className="h5 fw-bold mb-3" id="delivery-heading">
                    Delivery Details
                  </h2>

                  <div className="row g-3">
                    {/* Full Name */}
                    <div className="col-12 col-md-6">
                      <label htmlFor="fullName" className="form-label fw-semibold">
                        Full Name
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        autoComplete="name"
                        className="form-control"
                        style={inputStyle}
                        aria-invalid={!!errors.fullName}
                        {...register("fullName", {
                          required: "Full name is required.",
                        })}
                      />
                      <FieldError message={errors.fullName?.message} />
                    </div>

                    {/* Email */}
                    <div className="col-12 col-md-6">
                      <label htmlFor="email" className="form-label fw-semibold">
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        className="form-control"
                        style={inputStyle}
                        aria-invalid={!!errors.email}
                        {...register("email", {
                          required: "Email is required.",
                          pattern: {
                            value: /^\S+@\S+\.\S+$/,
                            message: "Enter a valid email address.",
                          },
                        })}
                      />
                      <FieldError message={errors.email?.message} />
                    </div>

                    {/* Phone */}
                    <div className="col-12 col-md-6">
                      <label htmlFor="phone" className="form-label fw-semibold">
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        autoComplete="tel"
                        className="form-control"
                        style={inputStyle}
                        aria-invalid={!!errors.phone}
                        {...register("phone", {
                          required: "Phone number is required.",
                          validate: (v) =>
                            /^\d{7,15}$/.test(v.replace(/[\s()-]/g, "")) ||
                            "Enter a valid phone number (7–15 digits).",
                        })}
                      />
                      <FieldError message={errors.phone?.message} />
                    </div>

                    {/* City */}
                    <div className="col-6 col-md-4">
                      <label htmlFor="city" className="form-label fw-semibold">
                        City
                      </label>
                      <input
                        id="city"
                        type="text"
                        autoComplete="address-level2"
                        className="form-control"
                        style={inputStyle}
                        aria-invalid={!!errors.city}
                        {...register("city", {
                          required: "City is required.",
                        })}
                      />
                      <FieldError message={errors.city?.message} />
                    </div>

                    {/* State */}
                    <div className="col-6 col-md-4">
                      <label htmlFor="state" className="form-label fw-semibold">
                        State
                      </label>
                      <input
                        id="state"
                        type="text"
                        autoComplete="address-level1"
                        className="form-control"
                        style={inputStyle}
                        aria-invalid={!!errors.state}
                        {...register("state", {
                          required: "State is required.",
                        })}
                      />
                      <FieldError message={errors.state?.message} />
                    </div>

                    {/* Postal Code */}
                    <div className="col-12 col-md-4">
                      <label htmlFor="postalCode" className="form-label fw-semibold">
                        Postal Code
                      </label>
                      <input
                        id="postalCode"
                        type="text"
                        autoComplete="postal-code"
                        className="form-control"
                        style={inputStyle}
                        aria-invalid={!!errors.postalCode}
                        {...register("postalCode", {
                          required: "Postal code is required.",
                          pattern: {
                            value: /^[A-Za-z0-9\s-]{3,10}$/,
                            message: "Enter a valid postal code.",
                          },
                        })}
                      />
                      <FieldError message={errors.postalCode?.message} />
                    </div>

                    {/* Street Address */}
                    <div className="col-12">
                      <label htmlFor="addressLine" className="form-label fw-semibold">
                        Street Address
                      </label>
                      <input
                        id="addressLine"
                        type="text"
                        autoComplete="street-address"
                        className="form-control"
                        style={inputStyle}
                        aria-invalid={!!errors.addressLine}
                        {...register("addressLine", {
                          required: "Address is required.",
                        })}
                      />
                      <FieldError message={errors.addressLine?.message} />
                    </div>

                    {/* Delivery Notes (optional) */}
                    <div className="col-12">
                      <label htmlFor="deliveryNotes" className="form-label fw-semibold">
                        Delivery Notes{" "}
                        <span style={{ color: theme.muted }}>(optional)</span>
                      </label>
                      <textarea
                        id="deliveryNotes"
                        className="form-control"
                        rows={2}
                        style={inputStyle}
                        {...register("deliveryNotes")}
                      />
                    </div>
                  </div>
                </div>
              </section>

              {/* Payment method card */}
              <section
                className="card border-0 shadow-sm"
                style={{ backgroundColor: theme.surface, borderRadius: 12 }}
                aria-labelledby="payment-heading"
              >
                <div className="card-body p-4">
                  <h2 className="h5 fw-bold mb-3" id="payment-heading">
                    Payment Method
                  </h2>

                  <div
                    className="row g-2 mb-3"
                    role="radiogroup"
                    aria-label="Payment method"
                  >
                    {/* Card option */}
                    <div className="col-12 col-sm-6">
                      <label
                        className="d-flex align-items-center gap-2 fw-semibold p-3 h-100"
                        style={radioCardStyle(paymentMethod === "card")}
                      >
                        <input
                          type="radio"
                          value="card"
                          style={{ accentColor: theme.accent }}
                          {...register("paymentMethod")}
                        />
                        Credit / Debit Card
                      </label>
                    </div>

                    {/* Cash option */}
                    <div className="col-12 col-sm-6">
                      <label
                        className="d-flex align-items-center gap-2 fw-semibold p-3 h-100"
                        style={radioCardStyle(paymentMethod === "cash")}
                      >
                        <input
                          type="radio"
                          value="cash"
                          style={{ accentColor: theme.accent }}
                          {...register("paymentMethod")}
                        />
                        Cash on Delivery
                      </label>
                    </div>
                  </div>

                  {/* Card fields only when "card" is selected */}
                  {paymentMethod === "card" && (
                    <div className="row g-3">
                      {/* Name on Card */}
                      <div className="col-12">
                        <label htmlFor="cardName" className="form-label fw-semibold">
                          Name on Card
                        </label>
                        <input
                          id="cardName"
                          type="text"
                          autoComplete="cc-name"
                          className="form-control"
                          style={inputStyle}
                          aria-invalid={!!errors.cardName}
                          {...register("cardName", {
                            required: "Name on card is required.",
                          })}
                        />
                        <FieldError message={errors.cardName?.message} />
                      </div>

                      {/* Card Number */}
                      <div className="col-12">
                        <label htmlFor="cardNumber" className="form-label fw-semibold">
                          Card Number
                        </label>
                        <input
                          id="cardNumber"
                          type="text"
                          inputMode="numeric"
                          autoComplete="cc-number"
                          className="form-control"
                          placeholder="1234 5678 9012 3456"
                          maxLength={23}
                          style={inputStyle}
                          aria-invalid={!!errors.cardNumber}
                          {...register("cardNumber", {
                            required: "Card number is required.",
                            pattern: {
                              value: /^\d{12,19}$/,
                              message: "Enter a valid card number (12–19 digits).",
                            },
                          })}
                        />
                        <FieldError message={errors.cardNumber?.message} />
                      </div>

                      {/* Expiry */}
                      <div className="col-6">
                        <label htmlFor="cardExpiry" className="form-label fw-semibold">
                          Expiry (MM/YY)
                        </label>
                        <input
                          id="cardExpiry"
                          type="text"
                          inputMode="numeric"
                          autoComplete="cc-exp"
                          className="form-control"
                          placeholder="08/27"
                          maxLength={5}
                          style={inputStyle}
                          aria-invalid={!!errors.cardExpiry}
                          {...register("cardExpiry", {
                            required: "Expiry date is required.",
                            pattern: {
                              value: /^(0[1-9]|1[0-2])\/\d{2}$/,
                              message: "Use MM/YY format.",
                            },
                            validate: (v) => {
                              const [mm, yy] = v.split("/").map(Number);
                              const expiry = new Date(2000 + yy, mm, 0);
                              return expiry >= new Date() || "Card has expired.";
                            },
                          })}
                        />
                        <FieldError message={errors.cardExpiry?.message} />
                      </div>

                      {/* CVC */}
                      <div className="col-6">
                        <label htmlFor="cardCvc" className="form-label fw-semibold">
                          CVC
                        </label>
                        <input
                          id="cardCvc"
                          type="text"
                          inputMode="numeric"
                          autoComplete="cc-csc"
                          className="form-control"
                          placeholder="123"
                          maxLength={4}
                          style={inputStyle}
                          aria-invalid={!!errors.cardCvc}
                          {...register("cardCvc", {
                            required: "CVC is required.",
                            pattern: {
                              value: /^\d{3,4}$/,
                              message: "CVC must be 3–4 digits.",
                            },
                          })}
                        />
                        <FieldError message={errors.cardCvc?.message} />
                      </div>
                    </div>
                  )}

                  {/* Cash message */}
                  {paymentMethod === "cash" && (
                    <p className="mb-0" style={{ color: theme.muted }}>
                      Pay the driver in cash when your order arrives.
                    </p>
                  )}
                </div>
              </section>
            </div>

            {/* ---------- Right column: order summary ---------- */}
            <div className="col-lg-4">
              <aside
                className="card border-0 shadow sticky-top"
                style={{
                  backgroundColor: theme.surface,
                  borderRadius: 12,
                  top: 88,
                }}
                aria-labelledby="summary-heading"
              >
                {/* Header strip with bottom divider, matching Cart.tsx */}
                <div
                  className="px-4 py-3"
                  style={{ borderBottom: `1px solid ${theme.border}` }}
                >
                  <h2 className="h5 fw-bold mb-0" id="summary-heading">
                    Order Summary
                  </h2>
                </div>

                <div className="card-body p-4">
                  {/* Cart items */}
                  <ul className="list-unstyled mb-3">
                    {mockCart.items.map((item) => (
                      <li
                        key={item.id}
                        className="d-flex justify-content-between py-1 small"
                        style={{ color: theme.muted }}
                      >
                        <span>
                          {item.name}{" "}
                          <span style={{ color: theme.text }}>
                            × {item.quantity}
                          </span>
                        </span>
                        <span
                          className="fw-semibold"
                          style={{ color: theme.text }}
                        >
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <hr style={{ borderColor: theme.border }} />

                  {/* Fee rows */}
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

                  {/* Total */}
                  <div className="d-flex justify-content-between mb-4">
                    <span className="fw-bold" style={{ color: theme.text }}>
                      Total
                    </span>
                    <span
                      className="fw-bold fs-5"
                      style={{ color: theme.text }}
                    >
                      ${total.toFixed(2)}
                    </span>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="btn w-100 fw-semibold py-2"
                    disabled={placingOrder}
                    style={{
                      backgroundColor: theme.accent,
                      color: theme.white,
                      borderRadius: 10,
                      opacity: placingOrder ? 0.75 : 1,
                    }}
                    onMouseOver={(e) => {
                      if (!placingOrder)
                        e.currentTarget.style.backgroundColor = theme.accentHover;
                    }}
                    onMouseOut={(e) => {
                      if (!placingOrder)
                        e.currentTarget.style.backgroundColor = theme.accent;
                    }}
                  >
                    {placingOrder ? "Placing Order…" : "Place Order"}
                  </button>

                  {/* Back to cart */}
                  <div className="text-center mt-3">
                    <Link
                      to="/cart"
                      className="text-decoration-none fw-semibold small"
                      style={{ color: theme.accent }}
                    >
                      ← Back to Cart
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
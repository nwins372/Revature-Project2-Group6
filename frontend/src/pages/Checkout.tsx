// src/pages/Checkout.tsx
import React, { useState } from "react";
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

// ---------- Types ----------
interface CheckoutForm {
  fullName: string;
  email: string;
  phone: string;
  addressLine: string;
  city: string;
  postalCode: string;
  deliveryNotes: string;
  paymentMethod: "card" | "cash";
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
}

type FormErrors = Partial<Record<keyof CheckoutForm, string>>;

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

// ---------- Component ----------
const Checkout: React.FC = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState<CheckoutForm>({
    fullName: "",
    email: "",
    phone: "",
    addressLine: "",
    city: "",
    postalCode: "",
    deliveryNotes: "",
    paymentMethod: "card",
    cardNumber: "",
    cardExpiry: "",
    cardCvc: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [placingOrder, setPlacingOrder] = useState(false);

  // ----- Derived totals (same logic as Cart.tsx) -----
  const subtotal = mockCart.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const deliveryFee = 2.99;
  const tax = subtotal * 0.08;
  const total = subtotal + deliveryFee + tax;

  // ----- Validation -----
  const validate = (values: CheckoutForm): FormErrors => {
    const next: FormErrors = {};

    if (!values.fullName.trim()) next.fullName = "Full name is required.";
    if (!values.email.trim()) {
      next.email = "Email is required.";
    } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
      next.email = "Enter a valid email address.";
    }
    if (!values.phone.trim()) next.phone = "Phone number is required.";
    if (!values.addressLine.trim()) next.addressLine = "Address is required.";
    if (!values.city.trim()) next.city = "City is required.";
    if (!values.postalCode.trim()) next.postalCode = "Postal code is required.";

    if (values.paymentMethod === "card") {
      if (!values.cardNumber.trim()) {
        next.cardNumber = "Card number is required.";
      } else if (!/^\d{12,19}$/.test(values.cardNumber.replace(/\s/g, ""))) {
        next.cardNumber = "Enter a valid card number (12–19 digits).";
      }
      if (!values.cardExpiry.trim()) {
        next.cardExpiry = "Expiry date is required.";
      } else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(values.cardExpiry)) {
        next.cardExpiry = "Use MM/YY format.";
      }
      if (!values.cardCvc.trim()) {
        next.cardCvc = "CVC is required.";
      } else if (!/^\d{3,4}$/.test(values.cardCvc)) {
        next.cardCvc = "CVC must be 3–4 digits.";
      }
    }

    return next;
  };

  // ----- Input change handler -----
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (errors[name as keyof CheckoutForm]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  // ----- Submit handler -----
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      const firstErrorField = Object.keys(validationErrors)[0];
      document
        .querySelector(`[name="${firstErrorField}"]`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    // Simulate placing the order (replace with POST /api/orders later).
    setPlacingOrder(true);
    setTimeout(() => {
      setPlacingOrder(false);
      navigate("/");
    }, 1200);
  };

  // Shared input styling
  const inputStyle: React.CSSProperties = {
    backgroundColor: theme.white,
    color: theme.text,
    borderColor: theme.border,
    borderRadius: 10,
  };

  // Error message helper
  const FieldError: React.FC<{ message?: string }> = ({ message }) =>
    message ? (
      <div className="small mt-1" style={{ color: theme.accent }}>
        {message}
      </div>
    ) : null;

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

        <form onSubmit={handleSubmit} noValidate>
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
                  <h2
                    className="h5 fw-bold mb-3"
                    id="delivery-heading"
                    style={{ color: theme.text }}
                  >
                    Delivery Details
                  </h2>

                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <label htmlFor="fullName" className="form-label fw-semibold">
                        Full Name
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        className="form-control"
                        style={inputStyle}
                        value={form.fullName}
                        onChange={handleChange}
                        aria-invalid={submitted && !!errors.fullName}
                      />
                      {submitted && <FieldError message={errors.fullName} />}
                    </div>

                    <div className="col-12 col-md-6">
                      <label htmlFor="email" className="form-label fw-semibold">
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        className="form-control"
                        style={inputStyle}
                        value={form.email}
                        onChange={handleChange}
                        aria-invalid={submitted && !!errors.email}
                      />
                      {submitted && <FieldError message={errors.email} />}
                    </div>

                    <div className="col-12 col-md-6">
                      <label htmlFor="phone" className="form-label fw-semibold">
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        className="form-control"
                        style={inputStyle}
                        value={form.phone}
                        onChange={handleChange}
                        aria-invalid={submitted && !!errors.phone}
                      />
                      {submitted && <FieldError message={errors.phone} />}
                    </div>

                    <div className="col-12 col-md-6">
                      <label htmlFor="postalCode" className="form-label fw-semibold">
                        Postal Code
                      </label>
                      <input
                        id="postalCode"
                        name="postalCode"
                        type="text"
                        className="form-control"
                        style={inputStyle}
                        value={form.postalCode}
                        onChange={handleChange}
                        aria-invalid={submitted && !!errors.postalCode}
                      />
                      {submitted && <FieldError message={errors.postalCode} />}
                    </div>

                    <div className="col-12">
                      <label htmlFor="addressLine" className="form-label fw-semibold">
                        Street Address
                      </label>
                      <input
                        id="addressLine"
                        name="addressLine"
                        type="text"
                        className="form-control"
                        style={inputStyle}
                        value={form.addressLine}
                        onChange={handleChange}
                        aria-invalid={submitted && !!errors.addressLine}
                      />
                      {submitted && <FieldError message={errors.addressLine} />}
                    </div>

                    <div className="col-12 col-md-6">
                      <label htmlFor="city" className="form-label fw-semibold">
                        City
                      </label>
                      <input
                        id="city"
                        name="city"
                        type="text"
                        className="form-control"
                        style={inputStyle}
                        value={form.city}
                        onChange={handleChange}
                        aria-invalid={submitted && !!errors.city}
                      />
                      {submitted && <FieldError message={errors.city} />}
                    </div>

                    <div className="col-12">
                      <label htmlFor="deliveryNotes" className="form-label fw-semibold">
                        Delivery Notes{" "}
                        <span style={{ color: theme.muted }}>(optional)</span>
                      </label>
                      <textarea
                        id="deliveryNotes"
                        name="deliveryNotes"
                        className="form-control"
                        rows={2}
                        style={inputStyle}
                        value={form.deliveryNotes}
                        onChange={handleChange}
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
                  <h2
                    className="h5 fw-bold mb-3"
                    id="payment-heading"
                    style={{ color: theme.text }}
                  >
                    Payment Method
                  </h2>

                  <div className="d-flex flex-wrap gap-4 mb-3">
                    <label className="d-flex align-items-center gap-2 fw-semibold">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="card"
                        checked={form.paymentMethod === "card"}
                        onChange={handleChange}
                        style={{ accentColor: theme.accent }}
                      />
                      Credit / Debit Card
                    </label>
                    <label className="d-flex align-items-center gap-2 fw-semibold">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cash"
                        checked={form.paymentMethod === "cash"}
                        onChange={handleChange}
                        style={{ accentColor: theme.accent }}
                      />
                      Cash on Delivery
                    </label>
                  </div>

                  {form.paymentMethod === "card" && (
                    <div className="row g-3">
                      <div className="col-12">
                        <label htmlFor="cardNumber" className="form-label fw-semibold">
                          Card Number
                        </label>
                        <input
                          id="cardNumber"
                          name="cardNumber"
                          type="text"
                          inputMode="numeric"
                          className="form-control"
                          placeholder="1234 5678 9012 3456"
                          style={inputStyle}
                          value={form.cardNumber}
                          onChange={handleChange}
                          aria-invalid={submitted && !!errors.cardNumber}
                        />
                        {submitted && <FieldError message={errors.cardNumber} />}
                      </div>

                      <div className="col-6">
                        <label htmlFor="cardExpiry" className="form-label fw-semibold">
                          Expiry (MM/YY)
                        </label>
                        <input
                          id="cardExpiry"
                          name="cardExpiry"
                          type="text"
                          className="form-control"
                          placeholder="08/27"
                          style={inputStyle}
                          value={form.cardExpiry}
                          onChange={handleChange}
                          aria-invalid={submitted && !!errors.cardExpiry}
                        />
                        {submitted && <FieldError message={errors.cardExpiry} />}
                      </div>

                      <div className="col-6">
                        <label htmlFor="cardCvc" className="form-label fw-semibold">
                          CVC
                        </label>
                        <input
                          id="cardCvc"
                          name="cardCvc"
                          type="text"
                          inputMode="numeric"
                          className="form-control"
                          placeholder="123"
                          style={inputStyle}
                          value={form.cardCvc}
                          onChange={handleChange}
                          aria-invalid={submitted && !!errors.cardCvc}
                        />
                        {submitted && <FieldError message={errors.cardCvc} />}
                      </div>
                    </div>
                  )}

                  {form.paymentMethod === "cash" && (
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
                className="card border-0 shadow-sm sticky-top"
                style={{
                  backgroundColor: theme.surface,
                  borderRadius: 12,
                  top: 88,
                }}
                aria-labelledby="summary-heading"
              >
                <div className="card-body p-4">
                  <h2
                    className="h5 fw-bold mb-3"
                    id="summary-heading"
                    style={{ color: theme.text }}
                  >
                    Order Summary
                  </h2>

                  <ul className="list-unstyled mb-3">
                    {mockCart.items.map((item) => (
                      <li
                        key={item.id}
                        className="d-flex justify-content-between mb-2 small"
                        style={{ color: theme.muted }}
                      >
                        <span>
                          {item.name}{" "}
                          <span style={{ color: theme.text }}>× {item.quantity}</span>
                        </span>
                        <span className="fw-semibold" style={{ color: theme.text }}>
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <hr style={{ borderColor: theme.border }} />

                  <div
                    className="d-flex justify-content-between mb-2 small"
                    style={{ color: theme.muted }}
                  >
                    <span>Subtotal</span>
                    <span className="fw-semibold" style={{ color: theme.text }}>
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div
                    className="d-flex justify-content-between mb-2 small"
                    style={{ color: theme.muted }}
                  >
                    <span>Delivery Fee</span>
                    <span className="fw-semibold" style={{ color: theme.text }}>
                      ${deliveryFee.toFixed(2)}
                    </span>
                  </div>
                  <div
                    className="d-flex justify-content-between mb-3 small"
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
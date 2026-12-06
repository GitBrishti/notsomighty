
import { useState } from "react";

import {
  ShoppingBag,
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  Trash2,
  MapPin,
  Truck,
  CreditCard,
  LockKeyhole,
  Package,
  ImageOff,
  Check,
} from "lucide-react";

import "./ShoppingFlow.css";

const LOCAL_DEVELOPMENT = (import.meta.env.DEV || import.meta.env.VITE_ENABLE_MOCK_CHECKOUT === "true");

const EMPTY_ADDRESS = {
  name: "",
  email: "",
  phone: "",
  address1: "",
  address2: "",
  city: "",
  state: "",
  pincode: "",
  country: "India",
};

/* =========================================
   PRODUCT HELPERS
========================================= */

function getCartItems(cart, products) {
  return cart.map((entry) => ({
    ...entry,
    product: products.find(
      (product) => product.id === entry.id
    ),
  }));
}

function ProductImage({ product }) {
  const [failed, setFailed] = useState(false);
  const image = product?.images?.[0];

  if (!image || failed) {
    return (
      <div className="sf-image-fallback">
        <ImageOff size={28} />
        <span>Artwork unavailable</span>
      </div>
    );
  }

  return (
    <img
      src={image}
      alt={product.name}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

/* =========================================
   CHECKOUT PROGRESS
========================================= */

function CheckoutSteps({ current }) {
  const steps = ["Bag", "Delivery", "Payment"];

  return (
    <div className="sf-steps">
      {steps.map((step, index) => (
        <div
          key={step}
          className={
            "sf-step " +
            (index === current ? "active " : "") +
            (index < current ? "completed" : "")
          }
          aria-current={
            index === current ? "step" : undefined
          }
        >
          <span>
            {index < current ? (
              <Check size={16} />
            ) : (
              index + 1
            )}
          </span>

          <strong>{step}</strong>
        </div>
      ))}
    </div>
  );
}

/* =========================================
   ORDER SUMMARY
========================================= */

function OrderSummary({ items, children }) {
  const count = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <aside className="sf-summary">
      <span className="sf-eyebrow">
        THE GOOD STUFF
      </span>

      <h2>Order Summary</h2>

      <div className="sf-summary-row">
        <span>Items</span>
        <strong>{count}</strong>
      </div>

      <div className="sf-summary-row">
        <span>Subtotal</span>
        <strong>To be announced</strong>
      </div>

      <div className="sf-summary-row">
        <span>Delivery</span>
        <strong>Not calculated</strong>
      </div>

      <div className="sf-summary-row">
        <span>Discount</span>
        <strong>—</strong>
      </div>

      <div className="sf-summary-total">
        <span>Total</span>
        <strong>Not available</strong>
      </div>

      {children}

      <div className="sf-secure-note">
        <LockKeyhole size={16} />
        Payment is currently unavailable.
      </div>
    </aside>
  );
}

/* =========================================
   EMPTY BAG
========================================= */

function EmptyBag() {
  return (
    <div className="sf-empty">
      <div className="sf-empty-icon">
        <ShoppingBag size={44} />
      </div>

      <h2>Your bag feels a little lonely.</h2>

      <p>
        Find something that makes you happy.
      </p>

      <a
        href="#/collections"
        className="sf-primary"
      >
        Explore Collections
        <ArrowRight size={19} />
      </a>
    </div>
  );
}

/* =========================================
   SHOPPING CART
========================================= */

export function ShoppingCart({
  cart,
  products,
  onQuantityChange,
  onRemove,
}) {
  const items = getCartItems(cart, products);

  const count = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const hasUnavailableItems = items.some(
    (item) => !item.product
  );

  return (
    <section className="sf-page">
      <CheckoutSteps current={0} />

      <div className="sf-heading">
        <span className="sf-eyebrow">
          LITTLE THINGS YOU LOVE
        </span>

        <h1>Your Bag ✳</h1>

        <p>
          {count} {count === 1 ? "item" : "items"} in
          your collection.
        </p>
      </div>

      {!items.length ? (
        <EmptyBag />
      ) : (
        <div className="sf-layout">
          <div className="sf-items">
            {items.map((item) => (
              <article
                key={item.id}
                className="sf-cart-item"
              >
                <div className="sf-product-image">
                  <ProductImage
                    key={item.product?.images?.[0]}
                    product={item.product}
                  />
                </div>

                <div className="sf-product-info">
                  {item.product ? (
                    <a href={`#/product/${item.id}`}>
                      <h3>{item.product.name}</h3>
                    </a>
                  ) : (
                    <h3>Artwork unavailable</h3>
                  )}

                  <p>{item.product?.type}</p>

                  <span className="sf-product-price">
                    {item.product
                      ? "Price to be announced"
                      : "No longer listed"}
                  </span>

                  <div className="sf-item-actions">
                    <div className="sf-quantity">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        disabled={
                          item.quantity <= 1 ||
                          !item.product
                        }
                        onClick={() =>
                          onQuantityChange(
                            item.id,
                            item.quantity - 1
                          )
                        }
                      >
                        <Minus size={16} />
                      </button>

                      <output>{item.quantity}</output>

                      <button
                        type="button"
                        aria-label="Increase quantity"
                        disabled={
                          item.quantity >= 99 ||
                          !item.product
                        }
                        onClick={() =>
                          onQuantityChange(
                            item.id,
                            item.quantity + 1
                          )
                        }
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    <button
                      type="button"
                      className="sf-remove"
                      onClick={() => onRemove(item.id)}
                    >
                      <Trash2 size={16} />
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            ))}

            <a
              href="#/collections"
              className="sf-back"
            >
              <ArrowLeft size={17} />
              Continue Shopping
            </a>
          </div>

          <OrderSummary items={items}>
            {hasUnavailableItems ? (
              <p className="sf-error">
                Remove unavailable items to continue.
              </p>
            ) : (
              <a
                href="#/checkout"
                className="sf-primary sf-full"
              >
                Proceed to Checkout
                <ArrowRight size={19} />
              </a>
            )}
          </OrderSummary>
        </div>
      )}
    </section>
  );
}

/* =========================================
   CHECKOUT
========================================= */

export function ShoppingCheckout({
  cart,
  products,
  addresses = [],
  accountPreview = false,
  onStartPayment,
}) {
  const items = getCartItems(cart, products);

  const [form, setForm] = useState({
    ...EMPTY_ADDRESS,
  });

  const [selectedAddress, setSelectedAddress] =
    useState("");

  const [error, setError] = useState("");
  const [review, setReview] = useState(false);

  const savedAddresses =
    accountPreview && LOCAL_DEVELOPMENT
      ? addresses
      : [];

  function updateField(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSelectedAddress("");
    setError("");
    setReview(false);
  }

  function chooseAddress(address) {
    setSelectedAddress(address.id);

    setForm((previous) => ({
      ...previous,
      name: address.name,
      phone: address.phone,
      address1: address.address1,
      address2: address.address2 || "",
      city: address.city,
      state: address.state,
      pincode: address.pincode,
      country: "India",
    }));

    setError("");
    setReview(false);
  }

  function reviewOrder(event) {
    event.preventDefault();

    if (!LOCAL_DEVELOPMENT) return;

    const cleaned = Object.fromEntries(
      Object.entries(form).map(([key, value]) => [
        key,
        value.trim(),
      ])
    );

    const required = [
      "name",
      "email",
      "phone",
      "address1",
      "city",
      "state",
      "pincode",
    ];

    if (required.some((key) => !cleaned[key])) {
      setError("Please complete all required fields.");
      return;
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        cleaned.email
      )
    ) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(cleaned.phone)) {
      setError("Please enter a valid mobile number.");
      return;
    }

    if (!/^[1-9]\d{5}$/.test(cleaned.pincode)) {
      setError("Please enter a valid PIN code.");
      return;
    }

    setForm(cleaned);
    setError("");
    setReview(true);
  }

  if (!items.length) {
    return (
      <section className="sf-page">
        <EmptyBag />
      </section>
    );
  }

  if (items.some((item) => !item.product)) {
    return (
      <section className="sf-page">
        <div className="sf-empty">
          <h2>Some items are unavailable.</h2>

          <p>
            Please review your shopping bag.
          </p>

          <a href="#/cart" className="sf-primary">
            Return to Bag
          </a>
        </div>
      </section>
    );
  }

  return (
    <section className="sf-page">
      <CheckoutSteps current={1} />

      <div className="sf-heading">
        <a href="#/cart" className="sf-back">
          <ArrowLeft size={17} />
          Back to Bag
        </a>

        <span className="sf-eyebrow">
          GOOD THINGS ARE COMING
        </span>

        <h1>Checkout ✳</h1>

        <p>
          A few little details before your order.
        </p>
      </div>

      <div className="sf-layout">
        <div className="sf-checkout-main">
          {!accountPreview && (
            <div className="sf-signin-banner">
              <span>Already have an account?</span>
              <a href="#/login">Sign In</a>
            </div>
          )}

          {savedAddresses.length > 0 && (
            <div className="sf-panel">
              <h2>
                <MapPin size={24} />
                Saved Addresses
              </h2>

              <div className="sf-saved-addresses">
                {savedAddresses.map((address) => (
                  <button
                    key={address.id}
                    type="button"
                    className={
                      "sf-address-option " +
                      (selectedAddress === address.id
                        ? "selected"
                        : "")
                    }
                    aria-pressed={
                      selectedAddress === address.id
                    }
                    onClick={() =>
                      chooseAddress(address)
                    }
                  >
                    <strong>
                      {address.type} — {address.name}
                    </strong>

                    <span>{address.address1}</span>

                    <span>
                      {address.city}, {address.state}
                      {" - "}
                      {address.pincode}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <form onSubmit={reviewOrder}>
            <fieldset
              className="sf-fieldset"
              disabled={!LOCAL_DEVELOPMENT}
            >
              <div className="sf-panel">
                <h2>
                  <MapPin size={24} />
                  Contact & Delivery Address
                </h2>

                <div className="sf-fields">
                  {[
                    ["name", "Full name", "text", 100],
                    ["email", "Email address", "email", 254],
                    ["phone", "Mobile number", "tel", 10],
                    ["pincode", "PIN code", "text", 6],
                    [
                      "address1",
                      "House no., building, street",
                      "text",
                      250,
                    ],
                    [
                      "address2",
                      "Area, landmark (optional)",
                      "text",
                      250,
                    ],
                    ["city", "City", "text", 100],
                    ["state", "State", "text", 100],
                  ].map(([name, placeholder, type, max]) => (
                    <input
                      key={name}
                      name={name}
                      type={type}
                      placeholder={placeholder}
                      aria-label={placeholder}
                      maxLength={max}
                      value={form[name]}
                      onChange={updateField}
                      autoComplete="off"
                      inputMode={
                        name === "phone" ||
                        name === "pincode"
                          ? "numeric"
                          : undefined
                      }
                      required={name !== "address2"}
                      className={
                        name === "address1" ||
                        name === "address2"
                          ? "sf-wide"
                          : ""
                      }
                    />
                  ))}

                  <input
                    value="India"
                    aria-label="Country"
                    readOnly
                    className="sf-wide"
                  />
                </div>
              </div>

              <div className="sf-panel">
                <h2>
                  <Truck size={24} />
                  Delivery Method
                </h2>

                <div className="sf-delivery-option">
                  <Truck size={28} />

                  <div>
                    <strong>Standard Delivery</strong>

                    <p>
                      Delivery availability and charges
                      are yet to be confirmed.
                    </p>
                  </div>
                </div>
              </div>

              {error && (
                <p className="sf-error" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="sf-primary sf-full"
              >
                Review Delivery Details
                <ArrowRight size={19} />
              </button>
            </fieldset>
          </form>

          {!LOCAL_DEVELOPMENT && (
            <p className="sf-error">
              Ordering is currently unavailable.
            </p>
          )}

          {review && (
            <div className="sf-panel sf-review">
              <h2>
                <Check size={24} />
                Delivery Details
              </h2>

              <strong>{form.name}</strong>
              <p>{form.email}</p>
              <p>{form.phone}</p>
              <p>{form.address1}</p>
              {form.address2 && <p>{form.address2}</p>}

              <p>
                {form.city}, {form.state} - {form.pincode}
              </p>

              <p>{form.country}</p>

              <button
                type="button"
                className="sf-outline"
                onClick={() => setReview(false)}
              >
                Close Review
              </button>
            </div>
          )}

          <div className="sf-panel">
            <h2>
              <CreditCard size={24} />
              Payment Method
            </h2>

            <div className="sf-payment-methods">
              <span>UPI</span>
              <span>Credit Card</span>
              <span>Debit Card</span>
              <span>Net Banking</span>
            </div>

            <p className="sf-muted">
              Online payment is currently unavailable.
            </p>
          </div>
        </div>

        <div className="sf-checkout-sidebar">
          <div className="sf-panel">
            <h2>
              <Package size={23} />
              Your Items
            </h2>

            {items.map((item) => (
              <div
                className="sf-mini-item"
                key={item.id}
              >
                <div className="sf-mini-image">
                  <ProductImage
                    key={item.product?.images?.[0]}
                    product={item.product}
                  />
                </div>

                <div>
                  <strong>{item.product.name}</strong>
                  <p>Quantity: {item.quantity}</p>
                </div>
              </div>
            ))}
          </div>

          <OrderSummary items={items}>
            <button
            type="button"
            className="sf-primary sf-full"
            disabled={!LOCAL_DEVELOPMENT || !review}
            onClick={onStartPayment}
            >
            Proceed to Payment
            <LockKeyhole size={18} />
            </button>
          </OrderSummary>
        </div>
      </div>
    </section>
  );
}

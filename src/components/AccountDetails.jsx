
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Plus,
  Pencil,
  Trash2,
  Package,
  Truck,
  Search,
  UserRound,
} from "lucide-react";

import "./AccountDetails.css";

const EMPTY_ADDRESS = {
  name: "",
  phone: "",
  address1: "",
  address2: "",
  city: "",
  state: "",
  pincode: "",
  country: "India",
  type: "Home",
};

function PageHeading({ eyebrow, title, description }) {
  return (
    <div className="nsm-detail-heading">
      <a href="#/profile" className="nsm-detail-back">
        <ArrowLeft size={18} />
        Back to My Account
      </a>

      <span className="nsm-detail-eyebrow">
        {eyebrow}
      </span>

      <h1>{title} ✳</h1>
      <p>{description}</p>
    </div>
  );
}

function AddressPage({ addresses, setAddresses }) {
  const [form, setForm] = useState(EMPTY_ADDRESS);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  function updateField(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function openNewAddress() {
    setForm({ ...EMPTY_ADDRESS });
    setEditingId(null);
    setError("");
    setShowForm(true);
  }

  function editAddress(address) {
    setForm({ ...address });
    setEditingId(address.id);
    setError("");
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingId(null);
    setForm({ ...EMPTY_ADDRESS });
    setError("");
  }

  function saveAddress(event) {
    event.preventDefault();
    setError("");

    const cleaned = Object.fromEntries(
      Object.entries(form).map(([key, value]) => [
        key,
        typeof value === "string" ? value.trim() : value,
      ])
    );

    const required = [
      "name",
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

    if (!/^[6-9]\d{9}$/.test(cleaned.phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!/^[1-9]\d{5}$/.test(cleaned.pincode)) {
      setError("Please enter a valid 6-digit PIN code.");
      return;
    }

    if (editingId) {
      setAddresses((previous) =>
        previous.map((address) =>
          address.id === editingId
            ? { ...cleaned, id: editingId }
            : address
        )
      );
    } else {
      setAddresses((previous) => [
        ...previous,
        {
          ...cleaned,
          id: crypto.randomUUID(),
        },
      ]);
    }

    closeForm();
  }

  function deleteAddress(id) {
    if (!window.confirm("Remove this address?")) {
      return;
    }

    setAddresses((previous) =>
      previous.filter((address) => address.id !== id)
    );

    if (editingId === id) {
      closeForm();
    }
  }

  return (
    <section className="nsm-detail-page">
      <PageHeading
        eyebrow="MAKE YOURSELF AT HOME"
        title="Saved Addresses"
        description="Manage your delivery addresses."
      />

      <div className="nsm-detail-toolbar">
        <h2>Your Addresses ({addresses.length})</h2>

        <button
          type="button"
          className="nsm-detail-button"
          onClick={openNewAddress}
        >
          <Plus size={19} />
          Add New Address
        </button>
      </div>

      {showForm && (
        <form
          className="nsm-address-form"
          onSubmit={saveAddress}
        >
          <h2>
            {editingId
              ? "Edit Address"
              : "Add Delivery Address"}
          </h2>

          <div className="nsm-address-fields">
            <input
              name="name"
              placeholder="Full name"
              aria-label="Full name"
              value={form.name}
              onChange={updateField}
              maxLength={100}
              autoComplete="off"
              required
            />

            <input
              name="phone"
              type="tel"
              inputMode="numeric"
              placeholder="Mobile number"
              aria-label="Mobile number"
              value={form.phone}
              onChange={updateField}
              maxLength={10}
              autoComplete="off"
              required
            />

            <input
              className="nsm-full-width"
              name="address1"
              placeholder="House no., building, street"
              aria-label="Address line 1"
              value={form.address1}
              onChange={updateField}
              maxLength={250}
              autoComplete="off"
              required
            />

            <input
              className="nsm-full-width"
              name="address2"
              placeholder="Area, landmark (optional)"
              aria-label="Address line 2"
              value={form.address2}
              onChange={updateField}
              maxLength={250}
              autoComplete="off"
            />

            <input
              name="pincode"
              inputMode="numeric"
              placeholder="PIN code"
              aria-label="PIN code"
              value={form.pincode}
              onChange={updateField}
              maxLength={6}
              autoComplete="off"
              required
            />

            <input
              name="city"
              placeholder="City"
              aria-label="City"
              value={form.city}
              onChange={updateField}
              maxLength={100}
              autoComplete="off"
              required
            />

            <input
              name="state"
              placeholder="State"
              aria-label="State"
              value={form.state}
              onChange={updateField}
              maxLength={100}
              autoComplete="off"
              required
            />

            <input
              name="country"
              value="India"
              aria-label="Country"
              readOnly
            />
          </div>

          <div className="nsm-address-types">
            {["Home", "Work", "Other"].map((type) => (
              <button
                key={type}
                type="button"
                aria-pressed={form.type === type}
                className={
                  form.type === type ? "selected" : ""
                }
                onClick={() =>
                  setForm((previous) => ({
                    ...previous,
                    type,
                  }))
                }
              >
                {type}
              </button>
            ))}
          </div>

          {error && (
            <p className="nsm-detail-error" role="alert">
              {error}
            </p>
          )}

          <div className="nsm-detail-actions">
            <button
              type="submit"
              className="nsm-detail-button"
            >
              Save Address
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              className="nsm-detail-outline"
              onClick={closeForm}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {!addresses.length && !showForm && (
        <div className="nsm-detail-empty">
          <div className="nsm-detail-symbol">
            <MapPin size={42} />
          </div>

          <h2>Home is where the art is.</h2>
          <p>You haven't added any addresses yet.</p>

          <button
            className="nsm-detail-button"
            onClick={openNewAddress}
          >
            Add an Address
            <Plus size={18} />
          </button>
        </div>
      )}

      <div className="nsm-address-grid">
        {addresses.map((address) => (
          <article
            className="nsm-address-card"
            key={address.id}
          >
            <div className="nsm-address-card-top">
              <MapPin size={24} />

              <span className="nsm-address-tag">
                {address.type}
              </span>
            </div>

            <h3>{address.name}</h3>

            <p>{address.address1}</p>

            {address.address2 && (
              <p>{address.address2}</p>
            )}

            <p>
              {address.city}, {address.state}
              {" - "}
              {address.pincode}
            </p>

            <p>{address.country}</p>
            <p>Phone: {address.phone}</p>

            <div className="nsm-address-card-actions">
              <button
                type="button"
                onClick={() => editAddress(address)}
              >
                <Pencil size={16} />
                Edit
              </button>

              <button
                type="button"
                onClick={() =>
                  deleteAddress(address.id)
                }
              >
                <Trash2 size={16} />
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function OrdersPage() {
  return (
    <section className="nsm-detail-page">
      <PageHeading
        eyebrow="LITTLE THINGS YOU LOVE"
        title="My Orders"
        description="View your purchases and keep track of your orders."
      />

      <div className="nsm-detail-toolbar">
        <h2>Order History</h2>

        <a
          href="#/track-order"
          className="nsm-detail-outline"
        >
          <Truck size={19} />
          Track Order
        </a>
      </div>

      <div className="nsm-detail-empty">
        <div className="nsm-detail-symbol">
          <Package size={44} />
        </div>

        <h2>Nothing on its way just yet.</h2>

        <p>
          Order history is currently unavailable.
          Discover something that feels like you.
        </p>

        <a
          href="#/collections"
          className="nsm-detail-button"
        >
          Explore Collections
          <ArrowRight size={19} />
        </a>
      </div>
    </section>
  );
}

function TrackOrderPage() {
  const [reference, setReference] = useState("");
  const [message, setMessage] = useState("");

  function trackOrder(event) {
    event.preventDefault();

    if (!reference.trim()) return;

    setMessage(
      "Order tracking is currently unavailable. Please try again later."
    );
  }

  return (
    <section className="nsm-detail-page">
      <PageHeading
        eyebrow="SOMETHING GOOD IS ON ITS WAY"
        title="Track Your Order"
        description="Keep track of your order's journey."
      />

      <div className="nsm-tracking-card">
        <div className="nsm-detail-symbol">
          <Truck size={42} />
        </div>

        <h2>Where's my order?</h2>

        <p>
          Enter your order reference to check
          its delivery status.
        </p>

        <form
          className="nsm-tracking-form"
          onSubmit={trackOrder}
        >
          <input
            placeholder="Enter order reference"
            aria-label="Order reference"
            value={reference}
            onChange={(event) => {
              setReference(event.target.value);
              setMessage("");
            }}
            maxLength={100}
            required
          />

          <button
            type="submit"
            className="nsm-detail-button"
          >
            <Search size={18} />
            Track Order
          </button>
        </form>

        {message && (
          <p
            className="nsm-tracking-message"
            role="status"
          >
            {message}
          </p>
        )}
      </div>

      <div className="nsm-tracking-stages">
        {[
          "Order Placed",
          "Confirmed",
          "Packed",
          "Shipped",
          "Delivered",
        ].map((stage, index) => (
          <div
            className="nsm-tracking-stage"
            key={stage}
          >
            <span>{index + 1}</span>
            <p>{stage}</p>
          </div>
        ))}
      </div>

      <p className="nsm-tracking-caption">
        Delivery milestones will appear once
        your order status is available.
      </p>
    </section>
  );
}

export default function AccountDetails({
  route,
  accountPreview,
  addresses,
  setAddresses,
}) {
  if (!accountPreview || !(import.meta.env.DEV || import.meta.env.VITE_ENABLE_MOCK_CHECKOUT === "true")) {
    return (
      <section className="nsm-detail-page">
        <div className="nsm-detail-empty">
          <div className="nsm-detail-symbol">
            <UserRound size={42} />
          </div>

          <h2>Welcome to your little corner.</h2>

          <p>Sign in to access your account.</p>

          <a
            href="#/login"
            className="nsm-detail-button"
          >
            Sign In
            <ArrowRight size={18} />
          </a>
        </div>
      </section>
    );
  }

  if (route === "addresses") {
    return (
      <AddressPage
        addresses={addresses}
        setAddresses={setAddresses}
      />
    );
  }

  if (route === "track-order") {
    return <TrackOrderPage />;
  }

  return <OrdersPage />;
}


import { useState } from "react";

import {
  ArrowLeft,
  ArrowRight,
  CreditCard,
  Smartphone,
  Landmark,
  LockKeyhole,
  CircleCheck,
  CircleX,
  Clock,
  PackageCheck,
} from "lucide-react";

import "./PaymentFlow.css";

const METHODS = [
  {
    id: "upi",
    title: "UPI",
    description: "Google Pay, PhonePe, Paytm",
    icon: Smartphone,
  },
  {
    id: "card",
    title: "Credit / Debit Card",
    description: "Visa, Mastercard, RuPay",
    icon: CreditCard,
  },
  {
    id: "netbanking",
    title: "Net Banking",
    description: "Internet banking",
    icon: Landmark,
  },
];

export default function PaymentFlow({ session }) {
  const [method, setMethod] = useState("upi");
  const [status, setStatus] = useState("selection");

  const selectedMethod = METHODS.find(
    (item) => item.id === method
  );

  if (!(import.meta.env.DEV || import.meta.env.VITE_ENABLE_MOCK_CHECKOUT === "true") || !session) {
    return (
      <section className="pf-page">
        <div className="pf-result">
          <LockKeyhole size={48} />

          <h1>Payment unavailable.</h1>

          <p>
            Online payments are currently unavailable.
          </p>

          <a href="#/cart" className="pf-primary">
            Return to Bag
          </a>
        </div>
      </section>
    );
  }

  /* PAYMENT PROCESSING */

  if (status === "processing") {
    return (
      <section className="pf-page">
        <div className="pf-result">
          <div className="pf-status-icon pf-yellow">
            <Clock size={45} />
          </div>

          <h1>Processing Payment</h1>

          <p>
            Selected method: {selectedMethod.title}
          </p>

          <p>
            Local payment simulation. No money
            will be charged.
          </p>

          <div className="pf-result-actions">
            <button
              className="pf-primary"
              onClick={() => setStatus("success")}
            >
              Simulate Successful Payment
            </button>

            <button
              className="pf-outline"
              onClick={() => setStatus("failure")}
            >
              Simulate Failed Payment
            </button>

            <button
              className="pf-outline"
              onClick={() => setStatus("cancelled")}
            >
              Cancel Payment
            </button>
          </div>
        </div>
      </section>
    );
  }

  /* PAYMENT SUCCESS */

  if (status === "success") {
    return (
      <section className="pf-page">
        <div className="pf-result">
          <div className="pf-status-icon pf-teal">
            <CircleCheck size={52} />
          </div>

          <span className="pf-eyebrow">
            GOOD THINGS ARE COMING
          </span>

          <h1>Payment Successful ✳</h1>

          <p>
            Payment simulation completed successfully.
            No money was charged.
          </p>

          <div className="pf-receipt">
            <div>
              <span>Payment Method</span>
              <strong>{selectedMethod.title}</strong>
            </div>

            <div>
              <span>Items</span>
              <strong>{session.itemCount}</strong>
            </div>

            <div>
              <span>Amount Charged</span>
              <strong>₹0.00</strong>
            </div>
          </div>

          <button
            className="pf-primary"
            onClick={() => setStatus("confirmation")}
          >
            Continue
            <ArrowRight size={19} />
          </button>
        </div>
      </section>
    );
  }

  /* PAYMENT FAILED */

  if (status === "failure") {
    return (
      <section className="pf-page">
        <div className="pf-result">
          <div className="pf-status-icon pf-coral">
            <CircleX size={52} />
          </div>

          <h1>Payment Failed.</h1>

          <p>
            We couldn't complete the simulated payment.
            Your shopping bag is safe.
          </p>

          <div className="pf-result-actions">
            <button
              className="pf-primary"
              onClick={() => setStatus("selection")}
            >
              Retry Payment
              <ArrowRight size={18} />
            </button>

            <a
              href="#/checkout"
              className="pf-outline"
            >
              Back to Checkout
            </a>
          </div>
        </div>
      </section>
    );
  }

  /* PAYMENT CANCELLED */

  if (status === "cancelled") {
    return (
      <section className="pf-page">
        <div className="pf-result">
          <div className="pf-status-icon pf-yellow">
            <CircleX size={48} />
          </div>

          <h1>Payment Cancelled.</h1>

          <p>
            No payment was made.
            Your items are still in your bag.
          </p>

          <div className="pf-result-actions">
            <button
              className="pf-primary"
              onClick={() => setStatus("selection")}
            >
              Try Again
            </button>

            <a href="#/cart" className="pf-outline">
              Return to Bag
            </a>
          </div>
        </div>
      </section>
    );
  }

  /* ORDER CONFIRMATION INTERFACE */

  if (status === "confirmation") {
    return (
      <section className="pf-page">
        <div className="pf-result">
          <div className="pf-status-icon pf-teal">
            <PackageCheck size={52} />
          </div>

          <span className="pf-eyebrow">
            MADE WITH HEART
          </span>

          <h1>Thank you! ✳</h1>

          <p>
            A little art. A little happiness.
          </p>

          <div className="pf-receipt">
            <div>
              <span>Session Reference</span>
              <strong>{session.reference}</strong>
            </div>

            <div>
              <span>Items</span>
              <strong>{session.itemCount}</strong>
            </div>

            <div>
              <span>Payment Method</span>
              <strong>{selectedMethod.title}</strong>
            </div>

            <div>
              <span>Status</span>
              <strong>Simulation completed</strong>
            </div>
          </div>

          <p>
            No actual order has been placed.
          </p>

          <a
            href="#/collections"
            className="pf-primary"
          >
            Continue Shopping
            <ArrowRight size={18} />
          </a>
        </div>
      </section>
    );
  }

  /* PAYMENT METHOD SELECTION */

  return (
    <section className="pf-page">
      <div className="pf-steps">
        <span>✓ Bag</span>
        <span>✓ Delivery</span>
        <strong>3 Payment</strong>
      </div>

      <a href="#/checkout" className="pf-back">
        <ArrowLeft size={18} />
        Back to Checkout
      </a>

      <div className="pf-heading">
        <span className="pf-eyebrow">
          ONE LAST LITTLE STEP
        </span>

        <h1>Payment ✳</h1>

        <p>Choose your preferred payment method.</p>
      </div>

      <div className="pf-layout">
        <div className="pf-panel">
          <h2>Payment Method</h2>

          <div className="pf-methods">
            {METHODS.map((item) => {
              const Icon = item.icon;

              return (
                <label
                  key={item.id}
                  className={
                    "pf-method " +
                    (method === item.id
                      ? "selected"
                      : "")
                  }
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={item.id}
                    checked={method === item.id}
                    onChange={() => setMethod(item.id)}
                  />

                  <div className="pf-method-icon">
                    <Icon size={26} />
                  </div>

                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.description}</p>
                  </div>
                </label>
              );
            })}
          </div>

          <div className="pf-secure">
            <LockKeyhole size={19} />

            <span>
              No card or banking details are required
              for this local payment simulation.
            </span>
          </div>
        </div>

        <aside className="pf-summary">
          <span className="pf-eyebrow">
            THE GOOD STUFF
          </span>

          <h2>Payment Summary</h2>

          <div className="pf-summary-row">
            <span>Items</span>
            <strong>{session.itemCount}</strong>
          </div>

          <div className="pf-summary-row">
            <span>Subtotal</span>
            <strong>Not calculated</strong>
          </div>

          <div className="pf-summary-row">
            <span>Delivery</span>
            <strong>Not calculated</strong>
          </div>

          <div className="pf-summary-total">
            <span>Payable Amount</span>
            <strong>Unavailable</strong>
          </div>

          <button
            className="pf-primary pf-full"
            onClick={() => setStatus("processing")}
          >
            Continue to Payment
            <ArrowRight size={19} />
          </button>

          <p className="pf-provider">
            Online payment integration: Razorpay
          </p>
        </aside>
      </div>
    </section>
  );
}

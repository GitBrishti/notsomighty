
import { useState } from "react";

import {
  ArrowRight,
  ArrowLeft,
  Eye,
  EyeOff,
  UserRound,
  ShoppingBag,
  MapPin,
  LogOut,
  Heart,
  Package,
  Mail,
  Truck,
} from "lucide-react";

import "./AccountPages.css";

const LOCAL_DEVELOPMENT = import.meta.env.DEV;

/* =========================================
   PASSWORD FIELD
========================================= */

function PasswordField({
  placeholder = "Password",
  name = "password",
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="nsm-password">
      <input
        name={name}
        type={visible ? "text" : "password"}
        placeholder={placeholder}
        aria-label={placeholder}
        minLength={8}
        autoComplete="off"
        required
      />

      <button
        type="button"
        aria-label={
          visible ? "Hide password" : "Show password"
        }
        onClick={() => setVisible(!visible)}
      >
        {visible ? (
          <EyeOff size={19} />
        ) : (
          <Eye size={19} />
        )}
      </button>
    </div>
  );
}

/* =========================================
   LOGIN, REGISTRATION & FORGOT PASSWORD
========================================= */

function AccountForm({ mode, onLogin }) {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const isRegister = mode === "register";
  const isForgot = mode === "forgot-password";

  function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setMessage("");

    if (!LOCAL_DEVELOPMENT) return;

    const form = event.currentTarget;
    const data = new FormData(form);

    if (isForgot) {
      setMessage(
        "Password reset is currently unavailable. No email was sent."
      );

      return;
    }

    if (
      isRegister &&
      data.get("password") !==
        data.get("confirmPassword")
    ) {
      setError("Passwords do not match.");
      return;
    }

    if (
      data.get("email") !== "test@example.com" ||
      data.get("password") !== "Test1234!"
    ) {
      setError(
        isRegister
          ? "Account registration is currently unavailable."
          : "Unable to sign in with these credentials."
      );

      return;
    }

    form.reset();

    onLogin();

    window.location.hash = "/profile";
  }

  return (
    <section className="nsm-account-layout">

      {/* LEFT ART SECTION */}

      <div className="nsm-account-art">

        <span className="nsm-account-eyebrow">
          YOUR LITTLE CREATIVE UNIVERSE
        </span>

        <div className="nsm-art-symbol">
          ✳
        </div>

        <h2>
          Good art.
          <br />
          Good people.
          <br />
          Good feelings.
        </h2>

        <p>
          A little space for everything you love.
        </p>

        <div className="nsm-art-sticker">
          <Heart size={30} />
          MADE WITH HEART
        </div>

      </div>

      {/* RIGHT ACCOUNT SECTION */}

      <div className="nsm-account-panel">

        <a
          href="#/home"
          className="nsm-back"
        >
          <ArrowLeft size={17} />
          Back to shopping
        </a>

        <span className="nsm-account-eyebrow">
          THE NOTSOMIGHTY CLUB
        </span>

        <h1>
          {isRegister
            ? "Join the club."
            : isForgot
            ? "Forgot password?"
            : "Welcome back."}
        </h1>

        <p className="nsm-account-description">
          {isRegister
            ? "Create your account and discover art that feels like you."
            : isForgot
            ? "Enter your registered email address to reset your password."
            : "Sign in to your NotSoMighty account."}
        </p>

        <form onSubmit={handleSubmit}>

          <fieldset
            className="nsm-account-form"
            disabled={!LOCAL_DEVELOPMENT}
          >

            {/* FULL NAME */}

            {isRegister && (
              <div className="nsm-field">

                <input
                  name="name"
                  placeholder="Full name"
                  aria-label="Full name"
                  autoComplete="off"
                  maxLength={100}
                  required
                />

              </div>
            )}

            {/* EMAIL ADDRESS */}

            <div className="nsm-field">

              <input
                name="email"
                type="email"
                placeholder="Email address"
                aria-label="Email address"
                autoComplete="off"
                maxLength={254}
                required
              />

            </div>

            {/* PASSWORD */}

            {!isForgot && (
              <PasswordField />
            )}

            {/* CONFIRM PASSWORD */}

            {isRegister && (
              <PasswordField
                placeholder="Confirm password"
                name="confirmPassword"
              />
            )}

            {/* FORGOT PASSWORD LINK */}

            {!isRegister && !isForgot && (
              <a
                href="#/forgot-password"
                className="nsm-forgot"
              >
                Forgot password?
              </a>
            )}

            {/* ERROR MESSAGE */}

            {error && (
              <p
                className="nsm-form-error"
                role="alert"
              >
                {error}
              </p>
            )}

            {/* STATUS MESSAGE */}

            {message && (
              <p
                className="nsm-form-success"
                role="status"
              >
                {message}
              </p>
            )}

            {/* SUBMIT BUTTON */}

            <button
              className="nsm-primary"
              type="submit"
            >
              {isRegister
                ? "Create Account"
                : isForgot
                ? "Reset Password"
                : "Sign In"}

              <ArrowRight size={20} />

            </button>

          </fieldset>

        </form>

        {!LOCAL_DEVELOPMENT && (
          <p className="nsm-account-unavailable">
            Account access is currently unavailable.
          </p>
        )}

        {/* ACCOUNT NAVIGATION */}

        <div className="nsm-account-bottom">

          {isRegister || isForgot ? (
            <>
              Already have an account?{" "}

              <a href="#/login">
                Sign In
              </a>
            </>
          ) : (
            <>
              Don't have an account?{" "}

              <a href="#/register">
                Create Account
              </a>
            </>
          )}

        </div>

      </div>

    </section>
  );
}

/* =========================================
   CUSTOMER PROFILE
========================================= */

function ProfilePage({ onLogout }) {

  function logout() {
    onLogout();
    window.location.hash = "/login";
  }

  return (
    <section className="nsm-profile">

      {/* PROFILE BANNER */}

      <div className="nsm-profile-banner">

        <div className="nsm-avatar">
          <UserRound size={45} />
        </div>

        <span className="nsm-account-eyebrow">
          YOUR LITTLE CORNER
        </span>

        <h1>
          My Account ✳
        </h1>

        <p>
          A little space for everything you love.
        </p>

      </div>

      {/* PROFILE GRID */}

      <div className="nsm-profile-grid">

        {/* PERSONAL DETAILS */}

        <article className="nsm-profile-card nsm-teal">

          <UserRound size={32} />

          <h2>
            Personal Details
          </h2>

          <p>
            Manage your personal information.
          </p>

          <small>
            No personal information available.
          </small>

        </article>

        {/* SHOPPING BAG */}

        <article className="nsm-profile-card nsm-yellow">

          <ShoppingBag size={32} />

          <h2>
            Shopping Bag
          </h2>

          <p>
            All the little things you love.
          </p>

          <a href="#/cart">
            View Bag
            <ArrowRight size={18} />
          </a>

        </article>

        {/* MY ORDERS */}

        <article className="nsm-profile-card nsm-coral">

          <Package size={32} />

          <h2>
            My Orders
          </h2>

          <p>
            View your purchases and order history.
          </p>

          <a href="#/my-orders">
            View Orders
            <ArrowRight size={18} />
          </a>

        </article>

        {/* SAVED ADDRESSES */}

        <article className="nsm-profile-card nsm-cream">

          <MapPin size={32} />

          <h2>
            Saved Addresses
          </h2>

          <p>
            Manage your delivery addresses.
          </p>

          <a href="#/addresses">
            Manage Addresses
            <ArrowRight size={18} />
          </a>

        </article>

        {/* ACCOUNT SECURITY */}

        <article className="nsm-profile-card nsm-yellow">

          <Mail size={32} />

          <h2>
            Account Security
          </h2>

          <p>
            Manage your password and account access.
          </p>

          <a href="#/forgot-password">
            Reset Password
            <ArrowRight size={18} />
          </a>

        </article>

        {/* TRACK ORDER */}

        <article className="nsm-profile-card nsm-teal">

          <Truck size={32} />

          <h2>
            Track Order
          </h2>

          <p>
            Follow your order's journey to your doorstep.
          </p>

          <a href="#/track-order">
            Track Order
            <ArrowRight size={18} />
          </a>

        </article>

      </div>

      {/* PROFILE ACTIONS */}

      <div className="nsm-profile-actions">

        <a
          href="#/collections"
          className="nsm-primary"
        >
          Continue Shopping

          <ArrowRight size={19} />

        </a>

        <button
          type="button"
          className="nsm-logout"
          onClick={logout}
        >
          <LogOut size={18} />

          Sign Out

        </button>

      </div>

    </section>
  );
}

/* =========================================
   ACCOUNT PAGE ROUTING
========================================= */

export default function AccountPages({
  route,
  accountPreview,
  setAccountPreview,
}) {

  if (
    route === "profile" &&
    accountPreview &&
    LOCAL_DEVELOPMENT
  ) {
    return (
      <ProfilePage
        onLogout={() => setAccountPreview(false)}
      />
    );
  }

  const mode =
    route === "register" ||
    route === "forgot-password"
      ? route
      : "login";

  return (
    <AccountForm
      key={mode}
      mode={mode}
      onLogin={() => setAccountPreview(true)}
    />
  );
}

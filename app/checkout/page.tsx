
"use client";

import { useState, type FormEvent } from "react";

type PaymentMethod = "card" | "cod" | "paypal";

type Address = {
  firstName: string;
  lastName: string;
  country: string;
  company?: string;
  street: string;
  apartment?: string;
  city: string;
  state: string;
  postal: string;
  phone: string;
};

const initialAddress: Address = {
  firstName: "",
  lastName: "",
  country: "",
  company: "",
  street: "",
  apartment: "",
  city: "",
  state: "",
  postal: "",
  phone: "",
};

const products = [
  {
    id: 1,
    name: "Blue Flower Print Crop Top",
    color: "Yellow",
    quantity: 1,
    price: 29,
    image: "/images/auth/Product40.png",
  },
  {
    id: 2,
    name: "Levender Hoodie",
    color: "Levender",
    quantity: 2,
    price: 119,
    image: "/images/auth/Frame 44.png",
  },
  {
    id: 3,
    name: "Black Sweatshirt",
    color: "Black",
    quantity: 2,
    price: 123,
    image: "/images/auth/Product (2).png",
  },
];

export default function CheckoutPage() {
  const [payment, setPayment] = useState<PaymentMethod>("card");
  const [sameAddress, setSameAddress] = useState(true);
  const [saveInfo, setSaveInfo] = useState(false);
  const [showSecurity, setShowSecurity] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  const [billing, setBilling] = useState<Address>(initialAddress);
  const [shipping, setShipping] = useState<Address>(initialAddress);

  const [card, setCard] = useState({
    number: "",
    name: "",
    expiry: "",
    security: "",
  });

  const subtotal = products.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const itemCount = products.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const savings = 30;
  const delivery = 5;
  const total = subtotal - savings + delivery;

  const updateBilling = (field: keyof Address, value: string) => {
    setBilling((prev) => ({ ...prev, [field]: value }));
  };

  const updateShipping = (field: keyof Address, value: string) => {
    setShipping((prev) => ({ ...prev, [field]: value }));
  };

  const updateCard = (field: keyof typeof card, value: string) => {
    setCard((prev) => ({ ...prev, [field]: value }));
  };

  const handleSearch = () => {
    if (search.trim()) {
      window.location.href =
        "/products?search=" + encodeURIComponent(search.trim());
    }
  };

  const handlePayment = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    const requiredFields: (keyof Address)[] = [
      "firstName",
      "lastName",
      "country",
      "street",
      "city",
      "state",
      "postal",
      "phone",
    ];

    for (const field of requiredFields) {
      if (!billing[field]?.trim()) {
        setMessage("Please complete all required billing details.");
        return;
      }
    }

    if (!sameAddress) {
      for (const field of requiredFields) {
        if (!shipping[field]?.trim()) {
          setMessage("Please complete your shipping address.");
          return;
        }
      }
    }

    if (payment === "card") {
      if (
        !card.number.trim() ||
        !card.name.trim() ||
        !card.expiry.trim() ||
        !card.security.trim()
      ) {
        setMessage("Please complete all card details.");
        return;
      }

      if (card.number.replace(/\s/g, "").length < 12) {
        setMessage("Please enter a valid card number.");
        return;
      }

      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(card.expiry)) {
        setMessage("Please enter expiry in MM/YY format.");
        return;
      }

      if (!/^\d{3,4}$/.test(card.security)) {
        setMessage("Please enter a valid security code.");
        return;
      }
    }

    setLoading(true);

    // Demo checkout only. No real payment is processed.
    // Card number and security code are never stored.
    try {
      sessionStorage.setItem(
        "euphoria-checkout",
        JSON.stringify({
          billing,
          shipping: sameAddress ? billing : shipping,
          paymentMethod: payment,
          saveInfo,
          subtotal,
          savings,
          delivery,
          total,
          items: products,
        })
      );

      window.location.href = "/confirmed-order";
    } catch {
      setLoading(false);
      setMessage("Unable to continue. Please try again.");
    }
  };

  return (
    <main className="checkout-page">

      {/* HEADER */}
      <header className="checkout-header">
        <a href="/" className="checkout-logo">
          <img src="/images/auth/Logo.png" alt="Euphoria" />
        </a>

        <nav className="checkout-nav">
          <a href="/products">Shop</a>
          <a href="/products?category=Men">Men</a>
          <a href="/products?category=Women">Women</a>
          <a href="/products?category=Kids">Combos</a>
          <a href="/products?category=Joggers">Joggers</a>
        </nav>

        {/* SEARCH BAR */}
        <div className="checkout-search">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSearch();
            }}
          />
        </div>

        {/* ONLY THREE HEADER ICONS */}
        <div className="checkout-icons">
          <a href="/wishlist" aria-label="Wishlist">
            <img src="/images/auth/heart.png" alt="Wishlist" />
          </a>

          <a href="/login" aria-label="Account">
            <img src="/images/auth/user.png" alt="Account" />
          </a>

          <a
            href="/cart"
            className="checkout-cart-icon"
            aria-label="Shopping Cart"
          >
            <img
              src="/images/auth/shopping cart.png"
              alt="Shopping Cart"
            />
          </a>
        </div>
      </header>

      {/* BREADCRUMB */}
      <div className="checkout-breadcrumb">
        <a href="/">Home</a>
        <span>›</span>
        <a href="/login">My Account</a>
        <span>›</span>
        <span>Check Out</span>
      </div>

      {/* CHECKOUT FORM */}
      <form className="checkout-layout" onSubmit={handlePayment}>
        <div className="checkout-left">

          <h1 className="checkout-heading">Check Out</h1>

          {/* BILLING DETAILS */}
          <section className="billing-section">
            <h2>Billing Details</h2>

            <div className="billing-grid">
              <div className="field">
                <label>First Name*</label>
                <input
                  required
                  placeholder="First Name"
                  value={billing.firstName}
                  onChange={(e) =>
                    updateBilling("firstName", e.target.value)
                  }
                />
              </div>

              <div className="field">
                <label>Last Name*</label>
                <input
                  required
                  placeholder="Last Name"
                  value={billing.lastName}
                  onChange={(e) =>
                    updateBilling("lastName", e.target.value)
                  }
                />
              </div>

              <div className="field">
                <label>Country / Region*</label>
                <input
                  required
                  placeholder="Country / Region"
                  value={billing.country}
                  onChange={(e) =>
                    updateBilling("country", e.target.value)
                  }
                />
              </div>

              <div className="field">
                <label>Company Name</label>
                <input
                  placeholder="Company (optional)"
                  value={billing.company}
                  onChange={(e) =>
                    updateBilling("company", e.target.value)
                  }
                />
              </div>

              <div className="field">
                <label>Street Address*</label>
                <input
                  required
                  placeholder="House number and street name"
                  value={billing.street}
                  onChange={(e) =>
                    updateBilling("street", e.target.value)
                  }
                />
              </div>

              <div className="field">
                <label>Apt, suite, unit</label>
                <input
                  placeholder="Apartment, suite, unit, etc. (optional)"
                  value={billing.apartment}
                  onChange={(e) =>
                    updateBilling("apartment", e.target.value)
                  }
                />
              </div>

              <div className="field">
                <label>City*</label>
                <input
                  required
                  placeholder="Town / City"
                  value={billing.city}
                  onChange={(e) =>
                    updateBilling("city", e.target.value)
                  }
                />
              </div>

              <div className="field">
                <label>State*</label>
                <select
                  required
                  value={billing.state}
                  onChange={(e) =>
                    updateBilling("state", e.target.value)
                  }
                >
                  <option value="">State</option>
                  <option value="Punjab">Punjab</option>
                  <option value="Sindh">Sindh</option>
                  <option value="KPK">Khyber Pakhtunkhwa</option>
                  <option value="Balochistan">Balochistan</option>
                  <option value="Islamabad">Islamabad</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="field">
                <label>Postal Code*</label>
                <input
                  required
                  placeholder="Postal Code"
                  value={billing.postal}
                  onChange={(e) =>
                    updateBilling("postal", e.target.value)
                  }
                />
              </div>

              <div className="field phone-field">
                <label>Phone*</label>
                <input
                  required
                  type="tel"
                  placeholder="Phone"
                  value={billing.phone}
                  onChange={(e) =>
                    updateBilling("phone", e.target.value)
                  }
                />
              </div>
            </div>

            <label className="save-info">
              <input
                type="checkbox"
                checked={saveInfo}
                onChange={(e) => setSaveInfo(e.target.checked)}
              />
              <span>Save my information for a faster checkout</span>
            </label>
          </section>

          {/* SHIPPING ADDRESS */}
          <section className="checkout-section">
            <h2>Shipping Address</h2>

            <p className="section-description">
              Select the address that matches your card or payment method.
            </p>

            <div className="option-box">
              <label className="radio-option">
                <input
                  type="radio"
                  checked={sameAddress}
                  onChange={() => setSameAddress(true)}
                />
                <strong>Same as Billing address</strong>
              </label>

              <div className="option-divider" />

              <label className="radio-option">
                <input
                  type="radio"
                  checked={!sameAddress}
                  onChange={() => setSameAddress(false)}
                />
                <strong>Use a different shipping address</strong>
              </label>
            </div>

            {!sameAddress && (
              <div className="different-address">
                <h3>Shipping Details</h3>

                <div className="billing-grid">
                  <div className="field">
                    <label>First Name*</label>
                    <input
                      required
                      placeholder="First Name"
                      value={shipping.firstName}
                      onChange={(e) =>
                        updateShipping("firstName", e.target.value)
                      }
                    />
                  </div>

                  <div className="field">
                    <label>Last Name*</label>
                    <input
                      required
                      placeholder="Last Name"
                      value={shipping.lastName}
                      onChange={(e) =>
                        updateShipping("lastName", e.target.value)
                      }
                    />
                  </div>

                  <div className="field">
                    <label>Country*</label>
                    <input
                      required
                      placeholder="Country"
                      value={shipping.country}
                      onChange={(e) =>
                        updateShipping("country", e.target.value)
                      }
                    />
                  </div>

                  <div className="field">
                    <label>Street Address*</label>
                    <input
                      required
                      placeholder="Street Address"
                      value={shipping.street}
                      onChange={(e) =>
                        updateShipping("street", e.target.value)
                      }
                    />
                  </div>

                  <div className="field">
                    <label>City*</label>
                    <input
                      required
                      placeholder="City"
                      value={shipping.city}
                      onChange={(e) =>
                        updateShipping("city", e.target.value)
                      }
                    />
                  </div>

                  <div className="field">
                    <label>State*</label>
                    <input
                      required
                      placeholder="State"
                      value={shipping.state}
                      onChange={(e) =>
                        updateShipping("state", e.target.value)
                      }
                    />
                  </div>

                  <div className="field">
                    <label>Postal Code*</label>
                    <input
                      required
                      placeholder="Postal Code"
                      value={shipping.postal}
                      onChange={(e) =>
                        updateShipping("postal", e.target.value)
                      }
                    />
                  </div>

                  <div className="field">
                    <label>Phone*</label>
                    <input
                      required
                      type="tel"
                      placeholder="Phone"
                      value={shipping.phone}
                      onChange={(e) =>
                        updateShipping("phone", e.target.value)
                      }
                    />
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* SHIPPING METHOD */}
          <section className="checkout-section">
            <h2>Shipping Method</h2>

            <div className="option-box shipping-method">
              <div className="delivery-date">
                Standard Delivery
              </div>

              <div className="option-divider" />

              <div className="delivery-charge">
                <div>
                  <strong>Delivery Charges</strong>
                  <small>Standard shipping fee</small>
                </div>
                <strong>${delivery.toFixed(2)}</strong>
              </div>
            </div>
          </section>

          {/* PAYMENT METHOD */}
          <section className="checkout-section payment-section">
            <h2>Payment Method</h2>

            <p className="section-description">
              Choose your preferred payment method.
            </p>

            <div className="payment-box">
              <label className="payment-option">
                <input
                  type="radio"
                  checked={payment === "card"}
                  onChange={() => setPayment("card")}
                />

                <div className="payment-content">
                  <strong>Credit Card</strong>
                  <p>We accept all major credit cards.</p>

                  {payment === "card" && (
                    <>
                      <div className="payment-brands">
                        <span>Google Pay</span>
                        <span className="visa">VISA</span>
                        <span className="paypal-brand">PayPal</span>
                        <span className="paypass">PayPass</span>
                      </div>

                      <div className="card-fields">
                        <input
                          placeholder="Card number"
                          inputMode="numeric"
                          autoComplete="cc-number"
                          maxLength={19}
                          value={card.number}
                          onChange={(e) => {
                            const value = e.target.value
                              .replace(/\D/g, "")
                              .slice(0, 16)
                              .replace(/(.{4})/g, "$1 ")
                              .trim();

                            updateCard("number", value);
                          }}
                        />

                        <input
                          placeholder="Name on card"
                          autoComplete="cc-name"
                          value={card.name}
                          onChange={(e) =>
                            updateCard("name", e.target.value)
                          }
                        />

                        <input
                          placeholder="Expiration date (MM/YY)"
                          autoComplete="cc-exp"
                          maxLength={5}
                          value={card.expiry}
                          onChange={(e) => {
                            let value = e.target.value
                              .replace(/\D/g, "")
                              .slice(0, 4);

                            if (value.length > 2) {
                              value =
                                value.slice(0, 2) +
                                "/" +
                                value.slice(2);
                            }

                            updateCard("expiry", value);
                          }}
                        />

                        <div className="security-input">
                          <input
                            type={showSecurity ? "text" : "password"}
                            placeholder="Security Code"
                            autoComplete="cc-csc"
                            maxLength={4}
                            value={card.security}
                            onChange={(e) =>
                              updateCard(
                                "security",
                                e.target.value
                                  .replace(/\D/g, "")
                                  .slice(0, 4)
                              )
                            }
                          />

                          <button
                            type="button"
                            onClick={() =>
                              setShowSecurity(!showSecurity)
                            }
                          >
                            {showSecurity ? "◉" : "◎"}
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </label>

              <div className="option-divider" />

              <label className="payment-option">
                <input
                  type="radio"
                  checked={payment === "cod"}
                  onChange={() => setPayment("cod")}
                />

                <div className="payment-content">
                  <strong>Cash on delivery</strong>
                  <p>Pay with cash upon delivery.</p>
                </div>
              </label>

              <div className="option-divider" />

              <label className="payment-option">
                <input
                  type="radio"
                  checked={payment === "paypal"}
                  onChange={() => setPayment("paypal")}
                />

                <div className="payment-content">
                  <strong>PayPal</strong>
                  <p>Pay through your PayPal account.</p>
                </div>
              </label>
            </div>
          </section>

          {message && (
            <div className="checkout-error">
              {message}
            </div>
          )}

          <button
            type="submit"
            className="pay-now-button"
            disabled={loading}
          >
            {loading ? "Please wait..." : "Pay Now"}
          </button>
        </div>

        {/* ORDER SUMMARY */}
        <aside className="order-summary">
          <h2>Order Summary</h2>

          <div className="summary-products">
            {products.map((product) => (
              <div className="summary-product" key={product.id}>
                <img src={product.image} alt={product.name} />

                <div className="summary-product-info">
                  <h3>
                    {product.name} × {product.quantity}
                  </h3>
                  <p>Color: {product.color}</p>
                </div>

                <strong>
                  ${(product.price * product.quantity).toFixed(2)}
                </strong>
              </div>
            ))}
          </div>

          <div className="summary-line">
            <span>Subtotal ({itemCount} items)</span>
            <strong>${subtotal.toFixed(2)}</strong>
          </div>

          <div className="summary-line savings-line">
            <span>Savings</span>
            <strong>-${savings.toFixed(2)}</strong>
          </div>

          <div className="summary-line">
            <span>Shipping</span>
            <strong>+${delivery.toFixed(2)}</strong>
          </div>

          <div className="summary-line summary-total">
            <strong>Total</strong>
            <strong>${total.toFixed(2)}</strong>
          </div>
        </aside>
      </form>

      {/* COMPLETE FOOTER */}
      <footer className="orders-footer">
        <div className="footer-main">

          {/* NEED HELP + SOCIAL ICONS */}
          <div className="footer-column">
            <h3>Need Help</h3>

            <a href="/contact-details">Contact Us</a>
            <a href="/contact-details">Track Order</a>
            <a href="/contact-details">Returns & Refunds</a>
            <a href="/contact-details">FAQ's</a>
            <a href="/contact-details">Career</a>

            <div className="social-icons">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
              >
                <img src="/images/auth/Group 10.png" alt="Facebook" />
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
              >
                <img src="/images/auth/Group 11.png" alt="Instagram" />
              </a>

              <a
                href="https://x.com/"
                target="_blank"
                rel="noreferrer"
              >
                <img src="/images/auth/Group 12.png" alt="Twitter" />
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
              >
                <img src="/images/auth/Group 13.png" alt="LinkedIn" />
              </a>
            </div>
          </div>

          {/* COMPANY */}
          <div className="footer-column">
            <h3>Company</h3>

            <a href="/products">About Us</a>
            <a href="/products">euphoria Blog</a>
            <a href="/products">euphoriastan</a>
            <a href="/contact-details">Collaboration</a>
            <a href="/contact-details">Media</a>
          </div>

          {/* MORE INFO */}
          <div className="footer-column">
            <h3>More Info</h3>

            <a href="/contact-details">Term and Conditions</a>
            <a href="/contact-details">Privacy Policy</a>
            <a href="/contact-details">Shipping Policy</a>
            <a href="/products">Sitemap</a>
          </div>

          {/* LOCATION + APP DOWNLOAD */}
          <div className="footer-column footer-location">
            <h3>Location</h3>

            <a href="mailto:support@euphoria.in">
              support@euphoria.in
            </a>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Udaipur+India"
              target="_blank"
              rel="noreferrer"
            >
              Eklingpura Chouraha, Ahmedabad Main Road
              <br />
              (NH 8- Near Mahadev Hotel) Udaipur, India- 313002
            </a>

            <h3 className="download-title">
              Download The App
            </h3>

            <div className="app-buttons">
              <a
                href="https://play.google.com/store"
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src="/images/auth/Group (2).png"
                  alt="Google Play"
                />
              </a>

              <a
                href="https://www.apple.com/app-store/"
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src="/images/auth/Group.png"
                  alt="App Store"
                />
              </a>
            </div>
          </div>
        </div>

        {/* POPULAR CATEGORIES */}
        <details className="popular-categories">
          <summary>
            <span>Popular Categories</span>
            <img
              src="/images/auth/Icon.png"
              alt="Expand Categories"
            />
          </summary>

          <div className="popular-links">
            <a href="/products?category=Men">Men</a>
            <a href="/products?category=Women">Women</a>
            <a href="/products?category=Kids">Kids</a>
            <a href="/products?category=Joggers">Joggers</a>
            <a href="/products">T-Shirts</a>
            <a href="/products">Summer Collection</a>
          </div>
        </details>

        {/* COPYRIGHT */}
        <div className="footer-copyright">
          Copyright © 2023 Euphoria Folks Pvt Ltd. All rights reserved.
        </div>
      </footer>

      {/* CSS */}
      <style jsx global>{`
        * {
          box-sizing: border-box;
        }

        .checkout-page {
          width: 100%;
          background: #fff;
          color: #3c4242;
          font-family: Arial, Helvetica, sans-serif;
          overflow-x: hidden;
        }

        /* HEADER */
        .checkout-header {
          min-height: 75px;
          padding: 10px 7%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          border-bottom: 1px solid #e5e5e5;
          background: white;
        }

        .checkout-logo {
          width: 95px;
          flex-shrink: 0;
        }

        .checkout-logo img {
          width: 100%;
          display: block;
        }

        .checkout-nav {
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .checkout-nav a {
          text-decoration: none;
          color: #555;
          font-size: 13px;
        }

        .checkout-nav a:hover {
          color: #8a33fd;
        }

        .checkout-search {
          width: 155px;
          height: 40px;
          background: #f5f5f5;
          border-radius: 7px;
          display: flex;
          align-items: center;
          padding: 0 10px;
          gap: 8px;
        }

        .checkout-search span {
          font-size: 22px;
          color: #777;
        }

        .checkout-search input {
          border: none;
          outline: none;
          background: transparent;
          width: 100%;
          font-size: 12px;
        }

        /* HEADER ICONS */
        .checkout-icons {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-shrink: 0;
        }

        .checkout-icons a {
          width: 44px;
          height: 44px;
          min-width: 44px;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 12px;
          border-radius: 8px;
          background: #f6f6f6;
          text-decoration: none;
          overflow: hidden;
        }

        .checkout-icons a img {
          width: 20px;
          height: 20px;
          object-fit: contain;
          display: block;
        }

        .checkout-icons .checkout-cart-icon {
          background: #8a33fd;
        }

        /* BREADCRUMB */
        .checkout-breadcrumb {
          padding: 20px 7%;
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 12px;
          color: #3c4242;
        }

        .checkout-breadcrumb a {
          text-decoration: none;
          color: #777;
        }

        /* MAIN LAYOUT */
        .checkout-layout {
          width: 86%;
          max-width: 1250px;
          margin: 7px auto 58px;
          display: grid;
          grid-template-columns: minmax(0, 2fr) minmax(260px, .96fr);
          gap: 30px;
          align-items: start;
        }

        .checkout-left {
          min-width: 0;
        }

        .checkout-heading {
          font-size: 22px;
          margin: 0 0 22px;
          padding-left: 14px;
          position: relative;
          font-weight: 700;
        }

        .checkout-heading::before {
          content: "";
          position: absolute;
          left: 0;
          top: 2px;
          width: 4px;
          height: 22px;
          background: #8a33fd;
          border-radius: 5px;
        }

        .billing-section h2,
        .checkout-section h2 {
          font-size: 16px;
          margin: 0 0 22px;
          font-weight: 600;
        }

        .billing-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 17px 22px;
        }

        .field {
          display: flex;
          flex-direction: column;
          gap: 7px;
          min-width: 0;
        }

        .field label {
          font-size: 12px;
          font-weight: 600;
          color: #333;
        }

        .field input,
        .field select {
          width: 100%;
          height: 43px;
          padding: 0 12px;
          border: 1px solid transparent;
          outline: none;
          border-radius: 6px;
          background: #f5f5f5;
          color: #444;
          font-size: 12px;
          font-family: inherit;
        }

        .field input:focus,
        .field select:focus {
          border-color: #8a33fd;
          background: white;
        }

        .field input::placeholder {
          color: #999;
        }

        .phone-field {
          max-width: calc(50% - 11px);
        }

        .save-info {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 20px;
          font-size: 12px;
          cursor: pointer;
        }

        .save-info input {
          accent-color: #8a33fd;
          width: 15px;
          height: 15px;
        }

        /* SECTIONS */
        .checkout-section {
          border-top: 1px solid #ededed;
          margin-top: 25px;
          padding-top: 22px;
        }

        .checkout-section h2 {
          margin-bottom: 10px;
        }

        .section-description {
          font-size: 12px;
          color: #777;
          margin: 0 0 17px;
        }

        .option-box {
          background: #f5f5f5;
          border-radius: 8px;
          padding: 12px 16px;
        }

        .radio-option {
          display: flex;
          align-items: center;
          gap: 10px;
          min-height: 42px;
          cursor: pointer;
          font-size: 12px;
        }

        .radio-option input,
        .payment-option > input {
          accent-color: #8a33fd;
          cursor: pointer;
          width: 15px;
          height: 15px;
          flex-shrink: 0;
        }

        .radio-option strong {
          font-weight: 600;
        }

        .option-divider {
          height: 1px;
          background: #d9d9d9;
          margin: 0;
        }

        .different-address {
          margin-top: 15px;
          padding: 18px;
          border: 1px solid #eee;
          border-radius: 8px;
        }

        .different-address h3 {
          font-size: 14px;
          margin: 0 0 15px;
        }

        /* SHIPPING */
        .shipping-method {
          padding: 12px 16px;
        }

        .delivery-date {
          padding: 10px 0;
          font-size: 12px;
          font-weight: 600;
        }

        .delivery-charge {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 15px 0 9px;
          font-size: 12px;
        }

        .delivery-charge small {
          display: block;
          color: #999;
          font-size: 10px;
          margin-top: 6px;
          font-weight: normal;
        }

        /* PAYMENT */
        .payment-box {
          background: #f5f5f5;
          border-radius: 8px;
          padding: 12px 16px;
        }

        .payment-option {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          padding: 16px 0;
          cursor: pointer;
          font-size: 12px;
        }

        .payment-option > input {
          margin-top: 3px;
        }

        .payment-content {
          flex: 1;
          min-width: 0;
        }

        .payment-content > strong {
          font-size: 13px;
          font-weight: 600;
        }

        .payment-content p {
          font-size: 11px;
          color: #777;
          margin: 6px 0 0;
        }

        .payment-brands {
          display: flex;
          gap: 9px;
          flex-wrap: wrap;
          margin: 17px 0;
        }

        .payment-brands span {
          min-width: 55px;
          height: 30px;
          background: white;
          border-radius: 5px;
          padding: 8px;
          text-align: center;
          font-size: 10px;
          font-weight: bold;
        }

        .payment-brands .visa {
          color: #17459c;
          font-size: 13px;
          font-style: italic;
        }

        .payment-brands .paypal-brand {
          color: #124b9a;
        }

        .payment-brands .paypass {
          color: #159447;
        }

        .card-fields {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 13px 16px;
          padding: 0 0 1px;
        }

        .card-fields > input,
        .security-input {
          height: 42px;
          width: 100%;
          border: 1px solid #bbb;
          border-radius: 6px;
          background: transparent;
        }

        .card-fields > input {
          outline: none;
          padding: 0 11px;
          font-size: 11px;
          min-width: 0;
        }

        .card-fields > input:focus,
        .security-input:focus-within {
          border-color: #8a33fd;
        }

        .security-input {
          display: flex;
          align-items: center;
          padding: 0 9px;
        }

        .security-input input {
          width: 100%;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          font-size: 11px;
        }

        .security-input button {
          border: none;
          background: transparent;
          cursor: pointer;
          color: #777;
          font-size: 17px;
        }

        .checkout-error {
          color: #d22;
          font-size: 12px;
          margin-top: 17px;
        }

        .pay-now-button {
          margin-top: 27px;
          padding: 13px 28px;
          border: none;
          border-radius: 6px;
          background: #8a33fd;
          color: white;
          font-size: 13px;
          cursor: pointer;
        }

        .pay-now-button:hover {
          background: #7023d8;
        }

        .pay-now-button:disabled {
          opacity: .6;
          cursor: not-allowed;
        }

        /* ORDER SUMMARY */
        .order-summary {
          margin-top: 40px;
          border: 1px solid #eeeeee;
          padding: 20px 16px;
          box-shadow: 0 1px 5px rgba(0,0,0,.03);
          border-radius: 5px;
        }

        .order-summary h2 {
          font-size: 17px;
          margin: 0 0 16px;
        }

        .summary-product {
          display: grid;
          grid-template-columns: 55px minmax(0, 1fr) auto;
          gap: 10px;
          align-items: center;
          padding: 12px 0;
          border-bottom: 1px solid #eee;
        }

        .summary-product img {
          width: 55px;
          height: 62px;
          object-fit: cover;
          border-radius: 5px;
        }

        .summary-product-info {
          min-width: 0;
        }

        .summary-product-info h3 {
          font-size: 11px;
          line-height: 1.5;
          font-weight: 600;
          margin: 0 0 5px;
        }

        .summary-product-info p {
          font-size: 10px;
          color: #777;
          margin: 0;
        }

        .summary-product > strong {
          font-size: 11px;
          white-space: nowrap;
        }

        .summary-line {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 12px;
          margin-top: 15px;
          gap: 10px;
        }

        .summary-line strong {
          font-size: 12px;
          white-space: nowrap;
        }

        .savings-line {
          color: #159447;
        }

        .summary-total {
          border-top: 1px solid #eee;
          padding-top: 17px;
          margin-top: 17px;
          font-size: 15px;
        }

        .summary-total strong {
          font-size: 15px;
        }

        /* FOOTER */
        .orders-footer {
          width: 100%;
          background: #3c4141 !important;
          color: white !important;
          padding: 55px 45px 28px;
        }

        .orders-footer * {
          box-sizing: border-box;
        }

        .orders-footer .footer-main {
          max-width: 1250px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr 1.2fr 2fr;
          gap: 40px;
        }

        .orders-footer .footer-column {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 16px;
        }

        .orders-footer .footer-column h3 {
          color: white !important;
          font-size: 19px;
          font-weight: 600;
          margin: 0 0 8px;
        }

        .orders-footer .footer-column > a {
          color: white !important;
          font-size: 13px;
          line-height: 1.6;
          text-decoration: none;
        }

        .orders-footer .footer-column > a:hover,
        .orders-footer .popular-links a:hover {
          color: #c9a5ff !important;
        }

        .orders-footer .social-icons {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 22px;
        }

        .orders-footer .social-icons a {
          width: 30px;
          height: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: white;
          border-radius: 7px;
          overflow: hidden;
        }

        .orders-footer .social-icons img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .orders-footer .download-title {
          margin: 20px 0 0 !important;
          font-size: 19px !important;
        }

        .orders-footer .app-buttons {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-top: 5px;
          flex-wrap: wrap;
        }

        .orders-footer .app-buttons a {
          display: block;
        }

        .orders-footer .app-buttons img {
          width: 145px;
          max-width: 100%;
          height: auto;
          display: block;
          object-fit: contain;
        }

        .orders-footer .popular-categories {
          max-width: 1250px;
          margin: 45px auto 0;
          padding: 22px 15px;
          border-top: 1px solid #657070;
          border-bottom: 1px solid #657070;
        }

        .orders-footer .popular-categories summary {
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
          list-style: none;
          color: white;
          font-size: 19px;
          font-weight: 600;
        }

        .orders-footer .popular-categories summary::-webkit-details-marker {
          display: none;
        }

        .orders-footer .popular-categories summary img {
          width: 20px;
          height: 20px;
          object-fit: contain;
        }

        .orders-footer .popular-links {
          display: flex;
          flex-wrap: wrap;
          gap: 25px;
          margin-top: 22px;
        }

        .orders-footer .popular-links a {
          color: white !important;
          font-size: 13px;
          text-decoration: none;
        }

        .orders-footer .footer-copyright {
          max-width: 1250px;
          margin: 35px auto 0;
          color: white !important;
          text-align: center;
          font-size: 12px;
          font-weight: 600;
        }

        /* TABLET */
        @media (max-width: 1000px) {
          .checkout-header {
            padding: 10px 4%;
            gap: 12px;
          }

          .checkout-nav {
            gap: 13px;
          }

          .checkout-layout {
            width: 92%;
            gap: 18px;
          }

          .orders-footer .footer-main {
            grid-template-columns: repeat(2, 1fr);
            gap: 40px;
          }
        }

        /* MOBILE */
        @media (max-width: 700px) {
          .checkout-header {
            height: auto;
            min-height: 70px;
            padding: 12px 4%;
            flex-wrap: wrap;
          }

          .checkout-logo {
            width: 80px;
          }

          .checkout-nav {
            order: 3;
            width: 100%;
            overflow-x: auto;
            justify-content: center;
            padding: 8px 0;
          }

          .checkout-nav a {
            white-space: nowrap;
            font-size: 11px;
          }

          .checkout-search {
            width: 110px;
            height: 38px;
          }

          .checkout-icons {
            gap: 7px;
          }

          .checkout-icons a {
            width: 44px;
            height: 44px;
            min-width: 44px;
            padding: 12px;
          }

          .checkout-breadcrumb {
            padding: 17px 5%;
          }

          .checkout-layout {
            width: 90%;
            grid-template-columns: 1fr;
            gap: 20px;
            margin-top: 10px;
            margin-bottom: 40px;
          }

          .order-summary {
            grid-row: 1;
            margin-top: 0;
          }

          .checkout-left {
            grid-row: 2;
          }

          .billing-grid {
            gap: 15px 12px;
          }

          .phone-field {
            max-width: calc(50% - 6px);
          }

          .orders-footer {
            padding: 45px 22px 25px;
          }

          .orders-footer .footer-main {
            grid-template-columns: 1fr 1fr;
            gap: 35px 20px;
          }

          .orders-footer .footer-column h3 {
            font-size: 17px;
          }

          .orders-footer .footer-column > a {
            font-size: 11px;
          }

          .orders-footer .footer-location {
            grid-column: 1 / -1;
          }

          .orders-footer .app-buttons img {
            width: 125px;
          }

          .orders-footer .popular-categories {
            padding: 18px 5px;
          }

          .orders-footer .popular-categories summary {
            font-size: 16px;
          }

          .orders-footer .popular-links {
            gap: 15px;
          }

          .orders-footer .footer-copyright {
            font-size: 10px;
            line-height: 1.7;
          }
        }

        /* SMALL MOBILE */
        @media (max-width: 400px) {
          .checkout-search {
            width: 85px;
          }

          .checkout-nav {
            gap: 13px;
          }

          .checkout-icons {
            gap: 5px;
          }

          .billing-grid {
            grid-template-columns: 1fr;
          }

          .phone-field {
            max-width: 100%;
          }

          .card-fields {
            grid-template-columns: 1fr;
          }

          .orders-footer .app-buttons {
            gap: 12px;
          }
        }
      `}</style>
    </main>
  );
}


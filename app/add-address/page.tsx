
"use client";

import { useState, type FormEvent } from "react";

type AddressForm = {
  firstName: string;
  lastName: string;
  country: string;
  company: string;
  street: string;
  apartment: string;
  city: string;
  state: string;
  phone: string;
  postalCode: string;
  instruction: string;
  defaultShipping: boolean;
  defaultBilling: boolean;
};

export default function AddAddressPage() {
  const [form, setForm] = useState<AddressForm>({
    firstName: "",
    lastName: "",
    country: "",
    company: "",
    street: "",
    apartment: "",
    city: "",
    state: "",
    phone: "",
    postalCode: "",
    instruction: "",
    defaultShipping: false,
    defaultBilling: false,
  });

  const update = (field: keyof AddressForm, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const existing = JSON.parse(
        localStorage.getItem("euphoriaAddresses") || "[]"
      );

      if (!Array.isArray(existing)) {
        throw new Error("Invalid address data");
      }

      const newAddress = {
        ...form,
        id: Date.now(),
      };

      let addresses = existing;

      if (form.defaultShipping) {
        addresses = addresses.map((address) => ({
          ...address,
          defaultShipping: false,
        }));
      }

      if (form.defaultBilling) {
        addresses = addresses.map((address) => ({
          ...address,
          defaultBilling: false,
        }));
      }

      addresses.push(newAddress);

      localStorage.setItem(
        "euphoriaAddresses",
        JSON.stringify(addresses)
      );

      alert("Address saved successfully!");
      window.location.href = "/my-account";
    } catch {
      alert("Unable to save address. Please try again.");
    }
  };

  return (
    <main className="add-address-page">

      {/* HEADER */}

      <header className="address-header">
        <a href="/" className="address-logo">
          <img src="/images/auth/Logo.png" alt="Euphoria" />
        </a>

        <nav className="address-nav">
          <a href="/products">Shop</a>
          <a href="/products">Men</a>
          <a href="/products">Women</a>
          <a href="/products">Combos</a>
          <a href="/products">Joggers</a>
        </nav>

        <div className="address-search">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 4.5 4.5" />
          </svg>
          <input
            placeholder="Search"
            aria-label="Search products"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                window.location.href =
                  "/products?search=" +
                  encodeURIComponent(e.currentTarget.value);
              }
            }}
          />
        </div>

        <div className="address-header-icons">

          <a href="/wishlist" aria-label="Wishlist">
            <img src="/images/auth/Component 1.png" alt="Wishlist" />
          </a>

          <a
            href="/my-account"
            className="active-account-icon"
            aria-label="My Account"
          >
            <img src="/images/auth/Component 2.png" alt="Account" />
          </a>

          <a href="/cart" aria-label="Cart">
            <img src="/images/auth/Component 3.png" alt="Cart" />
          </a>

        </div>
      </header>

      {/* BREADCRUMB */}

      <div className="address-breadcrumb">
        <a href="/">Home</a>
        <span>›</span>
        <a href="/my-account">My Account</a>
        <span>›</span>
        <strong>Delivery Address</strong>
      </div>

      {/* MAIN SECTION */}

      <section className="address-main">

        {/* SIDEBAR */}

        <aside className="address-sidebar">
          <h1>Hello Jhanvi</h1>
          <p>Welcome to your Account</p>

          <div className="address-sidebar-menu">

            <a href="/orders">
              <span>♧</span>
              My orders
            </a>

            <a href="/wishlist">
              <span>♡</span>
              Wishlist
            </a>

            <a href="/my-account" className="sidebar-active">
              <span>♙</span>
              My info
            </a>

            <a href="/login">
              <span>⇥</span>
              Sign out
            </a>

          </div>
        </aside>

        {/* ADD ADDRESS FORM */}

        <section className="address-form-section">

          <h2>My Info</h2>
          <h3>Add Address</h3>

          <form onSubmit={handleSubmit}>

            <div className="address-form-grid">

              <div className="address-field">
                <label>First Name*</label>
                <input
                  type="text"
                  placeholder="First Name"
                  value={form.firstName}
                  onChange={(e) => update("firstName", e.target.value)}
                  required
                />
              </div>

              <div className="address-field">
                <label>Last Name*</label>
                <input
                  type="text"
                  placeholder="Last Name"
                  value={form.lastName}
                  onChange={(e) => update("lastName", e.target.value)}
                  required
                />
              </div>

              <div className="address-field">
                <label>Country / Region*</label>
                <input
                  type="text"
                  placeholder="Country / Region"
                  value={form.country}
                  onChange={(e) => update("country", e.target.value)}
                  required
                />
              </div>

              <div className="address-field">
                <label>Company Name</label>
                <input
                  type="text"
                  placeholder="Company (optional)"
                  value={form.company}
                  onChange={(e) => update("company", e.target.value)}
                />
              </div>

              <div className="address-field">
                <label>Street Address*</label>
                <input
                  type="text"
                  placeholder="House number and street name"
                  value={form.street}
                  onChange={(e) => update("street", e.target.value)}
                  required
                />
              </div>

              <div className="address-field">
                <label>Apt, suite, unit</label>
                <input
                  type="text"
                  placeholder="Apartment, suite, unit, etc. (optional)"
                  value={form.apartment}
                  onChange={(e) => update("apartment", e.target.value)}
                />
              </div>

              <div className="address-field">
                <label>City*</label>
                <input
                  type="text"
                  placeholder="Town / City"
                  value={form.city}
                  onChange={(e) => update("city", e.target.value)}
                  required
                />
              </div>

              <div className="address-field">
                <label>State*</label>
                <select
                  value={form.state}
                  onChange={(e) => update("state", e.target.value)}
                  required
                >
                  <option value="">State</option>
                  <option value="Punjab">Punjab</option>
                  <option value="Sindh">Sindh</option>
                  <option value="Khyber Pakhtunkhwa">
                    Khyber Pakhtunkhwa
                  </option>
                  <option value="Balochistan">Balochistan</option>
                  <option value="Islamabad">Islamabad</option>
                  <option value="Rajasthan">Rajasthan</option>
                  <option value="Gujarat">Gujarat</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="address-field">
                <label>Phone*</label>
                <input
                  type="tel"
                  placeholder="Phone"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  required
                />
              </div>

              <div className="address-field">
                <label>Postal Code*</label>
                <input
                  type="text"
                  placeholder="Postal Code"
                  value={form.postalCode}
                  onChange={(e) => update("postalCode", e.target.value)}
                  required
                />
              </div>

            </div>

            {/* DELIVERY INSTRUCTION */}

            <div className="delivery-instruction">
              <label>Delivery Instruction</label>
              <textarea
                placeholder="Delivery Instruction"
                value={form.instruction}
                onChange={(e) => update("instruction", e.target.value)}
              />
            </div>

            {/* CHECKBOXES */}

            <div className="address-checkboxes">

              <label>
                <input
                  type="checkbox"
                  checked={form.defaultShipping}
                  onChange={(e) =>
                    update("defaultShipping", e.target.checked)
                  }
                />
                <span>Set as default shipping address</span>
              </label>

              <label>
                <input
                  type="checkbox"
                  checked={form.defaultBilling}
                  onChange={(e) =>
                    update("defaultBilling", e.target.checked)
                  }
                />
                <span>Set as default billing address</span>
              </label>

            </div>

            {/* BUTTONS */}

            <div className="address-form-buttons">

              <button type="submit" className="address-save">
                Save
              </button>

              <button
                type="button"
                className="address-cancel"
                onClick={() => {
                  window.location.href = "/my-account";
                }}
              >
                Cancel
              </button>

            </div>

          </form>
        </section>
      </section>

      {/* FOOTER */}

      <footer className="address-footer">

        <div className="address-footer-content">

          {/* NEED HELP */}

          <div className="address-footer-column">
            <h3>Need Help</h3>
            <a href="/contact-details">Contact Us</a>
            <a href="/orders">Track Order</a>
            <a href="/contact-details">Returns & Refunds</a>
            <a href="/contact-details">FAQ&apos;s</a>
            <a href="/contact-details">Career</a>
          </div>

          {/* COMPANY */}

          <div className="address-footer-column">
            <h3>Company</h3>
            <a href="/about-us">About Us</a>
            <a href="/about-us">euphoria Blog</a>
            <a href="/about-us">euphoriastan</a>
            <a href="/about-us">Collaboration</a>
            <a href="/about-us">Media</a>
          </div>

          {/* MORE INFO */}

          <div className="address-footer-column">
            <h3>More Info</h3>
            <a href="/terms-and-conditions">Terms and Conditions</a>
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/shipping-policy">Shipping Policy</a>
            <a href="/products">Sitemap</a>
          </div>

          {/* LOCATION */}

          <div className="address-footer-column address-location">
            <h3>Location</h3>

            <a href="mailto:support@euphoria.in">
              support@euphoria.in
            </a>

            <p>
              Eklingpura Chouraha, Ahmedabad Main Road
            </p>

            <p>
              (NH 8- Near Mahadev Hotel) Udaipur, India- 313002
            </p>

            <h3 className="address-download-title">
              Download The App
            </h3>

            <div className="address-app-buttons">
              <a href="#">
                <img
                  src="/images/auth/Group.png"
                  alt="Google Play"
                />
              </a>

              <a href="#">
                <img
                  src="/images/auth/Group (2).png"
                  alt="App Store"
                />
              </a>
            </div>
          </div>

        </div>

        {/* SOCIAL ICONS */}

        <div className="address-social">

          <a href="#" aria-label="Facebook">
            <img src="/images/auth/Group 10.png" alt="Facebook" />
          </a>

          <a href="#" aria-label="Instagram">
            <img src="/images/auth/Group 11.png" alt="Instagram" />
          </a>

          <a href="#" aria-label="Twitter">
            <img src="/images/auth/Group 12.png" alt="Twitter" />
          </a>

          <a href="#" aria-label="LinkedIn">
            <img src="/images/auth/Group 13.png" alt="LinkedIn" />
          </a>

        </div>

        {/* POPULAR CATEGORIES */}

        <div className="address-popular">

          <button
            type="button"
            onClick={(e) => {
              const links = e.currentTarget.nextElementSibling;
              links?.classList.toggle("show-popular-links");
            }}
          >
            Popular Categories
            <span>⌄</span>
          </button>

          <div className="address-popular-links">
            <a href="/products">Men</a>
            <a href="/products">Women</a>
            <a href="/products">Kids</a>
            <a href="/products">Joggers</a>
            <a href="/products">T-Shirts</a>
            <a href="/products">Summer Collection</a>
          </div>

        </div>

        {/* COPYRIGHT */}

        <div className="address-copyright">
          Copyright © 2023 Euphoria Folks Pvt Ltd. All rights reserved.
        </div>

      </footer>

      {/* PAGE CSS */}

      <style jsx global>{`

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: Arial, Helvetica, sans-serif;
          color: #3c4242;
        }

        .add-address-page {
          width: 100%;
          background: #fff;
        }

        /* HEADER */

        .address-header {
          min-height: 76px;
          padding: 0 7%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
          border-bottom: 1px solid #eeeeee;
        }

        .address-logo img {
          width: 90px;
          display: block;
        }

        .address-nav {
          display: flex;
          align-items: center;
          gap: 30px;
        }

        .address-nav a {
          color: #3c4242;
          text-decoration: none;
          font-size: 15px;
          white-space: nowrap;
        }

        .address-nav a:hover {
          color: #8a33fd;
        }

        .address-search {
          width: 185px;
          height: 42px;
          background: #f6f6f6;
          border-radius: 7px;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 0 12px;
        }

        .address-search svg {
          width: 19px;
          height: 19px;
          fill: none;
          stroke: #3c4242;
          stroke-width: 1.7;
          stroke-linecap: round;
        }

        .address-search input {
          border: none;
          outline: none;
          background: transparent;
          width: 100%;
          font-size: 13px;
        }

        /* THREE HEADER ICONS */

        .address-header-icons {
          display: flex;
          gap: 10px;
          align-items: center;
        }

        .address-header-icons a {
          width: 40px;
          height: 40px;
          display: flex;
          justify-content: center;
          align-items: center;
          border-radius: 8px;
          background: #f6f6f6;
          transition: background 0.2s ease;
        }

        .address-header-icons a:hover {
          background: #eeeeee;
        }

        .address-header-icons img {
          width: 21px;
          height: 21px;
          object-fit: contain;
          display: block;
        }

        .address-header-icons .active-account-icon {
          background: #8a33fd;
        }

        .address-header-icons .active-account-icon:hover {
          background: #7421e7;
        }

        /* BREADCRUMB */

        .address-breadcrumb {
          display: flex;
          gap: 12px;
          align-items: center;
          padding: 22px 7% 35px;
          font-size: 13px;
          color: #807d7e;
        }

        .address-breadcrumb a {
          color: #807d7e;
          text-decoration: none;
        }

        .address-breadcrumb strong {
          color: #3c4242;
        }

        /* MAIN */

        .address-main {
          max-width: 1600px;
          margin: auto;
          padding: 0 7% 68px;
          display: grid;
          grid-template-columns: 215px minmax(0, 1fr);
          gap: 65px;
        }

        /* SIDEBAR */

        .address-sidebar h1 {
          font-size: 23px;
          margin: 0 0 12px;
          padding-left: 15px;
          border-left: 4px solid #8a33fd;
        }

        .address-sidebar > p {
          font-size: 13px;
          color: #807d7e;
          margin: 0 0 28px;
        }

        .address-sidebar-menu {
          display: flex;
          flex-direction: column;
        }

        .address-sidebar-menu a {
          height: 43px;
          padding: 0 20px;
          display: flex;
          align-items: center;
          gap: 15px;
          color: #807d7e;
          font-size: 14px;
          text-decoration: none;
        }

        .address-sidebar-menu a span {
          font-size: 19px;
          width: 17px;
          text-align: center;
        }

        .address-sidebar-menu .sidebar-active {
          background: #f5f5f5;
          border-left: 2px solid #3c4242;
          color: #3c4242;
        }

        /* FORM SECTION */

        .address-form-section {
          width: 100%;
          min-width: 0;
        }

        .address-form-section h2 {
          font-size: 23px;
          margin: 0 0 13px;
          font-weight: 700;
        }

        .address-form-section h3 {
          font-size: 18px;
          margin: 0 0 38px;
          font-weight: 700;
        }

        .address-form-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          column-gap: 30px;
          row-gap: 24px;
        }

        .address-field {
          display: flex;
          flex-direction: column;
          gap: 9px;
          min-width: 0;
        }

        .address-field label,
        .delivery-instruction label {
          font-size: 14px;
          font-weight: 600;
          color: #3c4242;
        }

        .address-field input,
        .address-field select {
          width: 100%;
          height: 49px;
          border: none;
          outline: none;
          border-radius: 6px;
          background: #f6f6f6;
          padding: 0 16px;
          font-size: 13px;
          color: #3c4242;
          font-family: inherit;
        }

        .address-field input::placeholder,
        .delivery-instruction textarea::placeholder {
          color: #999999;
          opacity: 1;
        }

        .address-field select {
          appearance: auto;
          cursor: pointer;
        }

        .address-field input:focus,
        .address-field select:focus,
        .delivery-instruction textarea:focus {
          outline: 1px solid #8a33fd;
        }

        /* DELIVERY INSTRUCTION */

        .delivery-instruction {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-top: 24px;
        }

        .delivery-instruction textarea {
          width: 100%;
          height: 105px;
          resize: vertical;
          border: none;
          outline: none;
          border-radius: 6px;
          background: #f6f6f6;
          padding: 17px 16px;
          font-size: 13px;
          font-family: inherit;
          color: #3c4242;
        }

        /* CHECKBOXES */

        .address-checkboxes {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-top: 22px;
        }

        .address-checkboxes label {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 14px;
          color: #3c4242;
          cursor: pointer;
        }

        .address-checkboxes input {
          width: 15px;
          height: 15px;
          accent-color: #8a33fd;
          cursor: pointer;
          margin: 0;
        }

        /* BUTTONS */

        .address-form-buttons {
          display: flex;
          gap: 20px;
          margin-top: 42px;
        }

        .address-save,
        .address-cancel {
          width: 88px;
          height: 45px;
          border: none;
          border-radius: 6px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
        }

        .address-save {
          background: #8a33fd;
          color: white;
        }

        .address-save:hover {
          background: #7421e7;
        }

        .address-cancel {
          width: 99px;
          background: #f6f6f6;
          color: #3c4242;
        }

        .address-cancel:hover {
          background: #eaeaea;
        }

        /* FOOTER */

        .address-footer {
          width: 100%;
          background: #3c4242;
          color: white;
          padding: 55px 7% 30px;
        }

        .address-footer-content {
          max-width: 1250px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1fr 1.1fr 2.2fr;
          gap: 35px;
        }

        .address-footer-column {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 17px;
        }

        .address-footer-column h3 {
          font-size: 20px;
          margin: 0 0 10px;
          color: white;
        }

        .address-footer-column a,
        .address-footer-column p {
          font-size: 13px;
          line-height: 1.6;
          color: white;
          text-decoration: none;
          margin: 0;
        }

        .address-footer-column a:hover {
          text-decoration: underline;
        }

        .address-footer-column .address-download-title {
          margin-top: 45px;
          font-size: 20px;
        }

        .address-app-buttons {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .address-app-buttons img {
          width: 125px;
          height: 40px;
          object-fit: contain;
        }

        /* SOCIAL */

        .address-social {
          max-width: 1250px;
          margin: 30px auto 35px;
          display: flex;
          gap: 12px;
        }

        .address-social a {
          width: 34px;
          height: 34px;
          border-radius: 8px;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .address-social img {
          width: 22px;
          height: 22px;
          object-fit: contain;
        }

        /* POPULAR CATEGORIES */

        .address-popular {
          max-width: 1250px;
          margin: auto;
          border-top: 1px solid #ffffff35;
          border-bottom: 1px solid #ffffff35;
        }

        .address-popular > button {
          width: 100%;
          height: 60px;
          padding: 0 15px;
          background: transparent;
          border: none;
          color: white;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 18px;
          font-weight: 700;
          cursor: pointer;
        }

        .address-popular > button span {
          font-size: 24px;
        }

        .address-popular-links {
          display: none;
          gap: 25px;
          flex-wrap: wrap;
          padding: 10px 15px 20px;
        }

        .address-popular-links.show-popular-links {
          display: flex;
        }

        .address-popular-links a {
          color: white;
          text-decoration: none;
          font-size: 13px;
        }

        .address-popular-links a:hover {
          text-decoration: underline;
        }

        /* COPYRIGHT */

        .address-copyright {
          text-align: center;
          max-width: 1250px;
          margin: 32px auto 0;
          font-size: 13px;
          font-weight: 600;
          color: white;
        }

        /* TABLET */

        @media (max-width: 1050px) {

          .address-header {
            padding: 0 4%;
            gap: 15px;
          }

          .address-nav {
            gap: 15px;
          }

          .address-main {
            padding-left: 4%;
            padding-right: 4%;
            grid-template-columns: 190px minmax(0, 1fr);
            gap: 35px;
          }

          .address-footer-content {
            gap: 20px;
          }

        }

        /* MOBILE */

        @media (max-width: 750px) {

          .address-header {
            height: auto;
            min-height: 75px;
            flex-wrap: wrap;
            padding: 12px 4%;
          }

          .address-logo img {
            width: 75px;
          }

          .address-nav {
            order: 4;
            width: 100%;
            overflow-x: auto;
            padding: 10px 0;
          }

          .address-nav a {
            font-size: 13px;
          }

          .address-search {
            width: 115px;
          }

          .address-header-icons {
            gap: 5px;
          }

          .address-header-icons a {
            width: 34px;
            height: 34px;
          }

          .address-header-icons img {
            width: 19px;
            height: 19px;
          }

          .address-breadcrumb {
            padding: 18px 4%;
            font-size: 12px;
          }

          .address-main {
            display: block;
            padding: 10px 4% 55px;
          }

          .address-sidebar {
            margin-bottom: 40px;
          }

          .address-sidebar-menu {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
          }

          .address-sidebar-menu a {
            padding: 0 10px;
          }

          .address-form-section h3 {
            margin-bottom: 25px;
          }

          .address-form-grid {
            gap: 20px 14px;
          }

          .address-field label {
            font-size: 12px;
          }

          .address-field input,
          .address-field select {
            height: 45px;
            padding: 0 10px;
            font-size: 12px;
          }

          .delivery-instruction textarea {
            height: 100px;
          }

          .address-footer {
            padding: 40px 5% 25px;
          }

          .address-footer-content {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 35px 20px;
          }

          .address-footer-column h3 {
            font-size: 17px;
          }

          .address-footer-column a,
          .address-footer-column p {
            font-size: 12px;
          }

        }

        @media (max-width: 430px) {

          .address-search {
            width: 95px;
          }

          .address-form-grid {
            grid-template-columns: 1fr;
          }

          .address-form-section h2 {
            font-size: 22px;
          }

          .address-form-section h3 {
            font-size: 17px;
          }

          .address-form-buttons {
            margin-top: 30px;
          }

          .address-footer-content {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .address-app-buttons {
            flex-direction: column;
            align-items: flex-start;
          }

          .address-copyright {
            line-height: 1.7;
          }

        }

      `}</style>

    </main>
  );
}

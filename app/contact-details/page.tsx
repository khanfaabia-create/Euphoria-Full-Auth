
"use client";

import { useState } from "react";

type Address = {
  id: number;
  name: string;
  phone: string;
  address: string;
  tag: string;
  defaultType?: string;
};

export default function ContactDetailsPage() {
  const [name, setName] = useState("Jhanvi Shah");
  const [email, setEmail] = useState("Jhanvi@gmail.com");
  const [phone, setPhone] = useState("8908252445");
  const [password, setPassword] = useState("12345678");

  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: 1,
      name: "Jhanvi shah",
      phone: "8980252445",
      address: "1/4 Pragatinaagar Flats, opp. jain derasar, near Jain derasar, Vijaynagar road",
      tag: "Home",
      defaultType: "billing",
    },
    {
      id: 2,
      name: "Jhanvi shah",
      phone: "8980252445",
      address: "1/4 Pragatinaagar Flats, opp. jain derasar, near Jain derasar, Vijaynagar road",
      tag: "Home",
      defaultType: "shipping",
    },
    {
      id: 3,
      name: "Jhanvi shah",
      phone: "8980252445",
      address: "1/4 Pragatinaagar Flats, opp. jain derasar, near Jain derasar, Vijaynagar road",
      tag: "Office",
    },
    {
      id: 4,
      name: "Jhanvi shah",
      phone: "8980252445",
      address: "1/4 Pragatinaagar Flats, opp. jain derasar, near Jain derasar, Vijaynagar road",
      tag: "Home2",
    },
  ]);

  const [modal, setModal] = useState("");
  const [editField, setEditField] = useState("");
  const [editValue, setEditValue] = useState("");
  const [selectedAddress, setSelectedAddress] = useState<number | null>(null);

  function openChange(field: string, value: string) {
    setEditField(field);
    setEditValue(value);
    setModal("change");
  }

  function saveChange() {
    if (editField === "Name") setName(editValue);
    if (editField === "Email Address") setEmail(editValue);
    if (editField === "Phone Number") setPhone(editValue);
    if (editField === "Password") setPassword(editValue);
    setModal("");
  }

  function removeAddress(id: number) {
    setAddresses((previous) => previous.filter((item) => item.id !== id));
  }

  function setDefault(id: number, type: string) {
    setAddresses((previous) =>
      previous.map((item) => ({
        ...item,
        defaultType:
          item.id === id
            ? type
            : item.defaultType === type
              ? undefined
              : item.defaultType,
      }))
    );
  }

  function addAddress() {
    const newAddress: Address = {
      id: Date.now(),
      name: editValue || name,
      phone,
      address: "New address",
      tag: "Home",
    };

    setAddresses((previous) => [...previous, newAddress]);
    setModal("");
    setEditValue("");
  }

  return (
    <main className="account-page">

      {/* HEADER */}
      <header className="site-header">
        <a href="/" className="logo">
          <img src="/images/auth/Logo.png" alt="Euphoria" />
        </a>

        <nav className="main-nav">
          <a href="/products">Shop</a>
          <a href="/products">Men</a>
          <a href="/products">Women</a>
          <a href="/products">Combos</a>
          <a href="/products">Joggers</a>
        </nav>

        <div className="header-right">
          <form className="search-box" action="/products">
            <svg viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="7" />
              <path d="m16 16 4 4" />
            </svg>
            <input name="search" placeholder="Search" />
          </form>

          <a href="/wishlist" className="header-icon" aria-label="Wishlist">
            <svg viewBox="0 0 24 24">
              <path d="M20.8 8.6c0 4.1-8.8 10-8.8 10s-8.8-5.9-8.8-10a4.4 4.4 0 0 1 8.8-1 4.4 4.4 0 0 1 8.8 1Z" />
            </svg>
          </a>

          <a href="/contact-details" className="header-icon active-icon" aria-label="Account">
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="8" r="3.5" />
              <path d="M5 20c.5-4 3.1-6 7-6s6.5 2 7 6" />
            </svg>
          </a>

          <a href="/cart" className="header-icon" aria-label="Cart">
            <svg viewBox="0 0 24 24">
              <path d="M3 4h2l2.2 11h10.9l2-8H6" />
              <circle cx="9" cy="19" r="1" />
              <circle cx="17" cy="19" r="1" />
            </svg>
          </a>
        </div>
      </header>

      {/* BREADCRUMB */}
      <div className="breadcrumb">
        <a href="/">Home</a>
        <span>›</span>
        <a href="/contact-details">My Account</a>
        <span>›</span>
        <strong>Personal Info</strong>
      </div>

      {/* ACCOUNT CONTENT */}
      <div className="account-layout">

        {/* SIDEBAR */}
        <aside className="account-sidebar">
          <h2>Hello Jhanvi</h2>
          <p className="welcome">Welcome to your Account</p>

          <div className="sidebar-links">

            <a href="/my-orders" className="sidebar-link">
              <svg viewBox="0 0 24 24">
                <path d="M6 8h12v12H6zM9 8V5a3 3 0 0 1 6 0v3" />
                <path d="M9 13h6M9 16h4" />
              </svg>
              My orders
            </a>

            <a href="/wishlist" className="sidebar-link">
              <svg viewBox="0 0 24 24">
                <path d="M20.8 8.6c0 4.1-8.8 10-8.8 10s-8.8-5.9-8.8-10a4.4 4.4 0 0 1 8.8-1 4.4 4.4 0 0 1 8.8 1Z" />
              </svg>
              Wishlist
            </a>

            <a href="/contact-details" className="sidebar-link selected">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="8" r="3.5" />
                <path d="M5 20c.5-4 3.1-6 7-6s6.5 2 7 6" />
              </svg>
              My info
            </a>

            <a href="/login" className="sidebar-link">
              <svg viewBox="0 0 24 24">
                <path d="M10 17l5-5-5-5M15 12H3" />
                <path d="M13 4h6a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6" />
              </svg>
              Sign out
            </a>

          </div>
        </aside>

        {/* MAIN INFO */}
        <section className="account-content">

          <h1>My Info</h1>
          <h3 className="section-heading">Contact Details</h3>

          <div className="contact-list">

            <div className="contact-row">
              <div>
                <span>Your Name</span>
                <strong>{name}</strong>
              </div>
              <button onClick={() => openChange("Name", name)}>Change</button>
            </div>

            <div className="contact-row">
              <div>
                <span>Email Address</span>
                <strong>{email}</strong>
              </div>
              <button onClick={() => openChange("Email Address", email)}>Change</button>
            </div>

            <div className="contact-row">
              <div>
                <span>Phone Number</span>
                <strong>{phone}</strong>
              </div>
              <button onClick={() => openChange("Phone Number", phone)}>Change</button>
            </div>

            <div className="contact-row">
              <div>
                <span>Password</span>
                <strong>••••••••</strong>
              </div>
              <button onClick={() => openChange("Password", password)}>Change</button>
            </div>

          </div>

          {/* ADDRESS */}
          <div className="address-heading">
            <h3>Address</h3>
            <button
              onClick={() => {
                setEditValue("");
                setModal("add");
              }}
            >
              Add New
            </button>
          </div>

          <div className="address-grid">
            {addresses.map((address) => (
              <div className="address-card" key={address.id}>

                <h4>{address.name}</h4>
                <p>{address.phone}</p>
                <p className="address-text">{address.address}</p>

                <div className="address-tags">
                  <span>{address.tag}</span>

                  {address.defaultType && (
                    <span>
                      Default {address.defaultType} address
                    </span>
                  )}
                </div>

                <div className="address-actions">
                  <button onClick={() => removeAddress(address.id)}>
                    Remove
                  </button>
                  <span>|</span>
                  <button
                    onClick={() => {
                      setSelectedAddress(address.id);
                      setEditValue(address.name);
                      setModal("edit");
                    }}
                  >
                    Edit
                  </button>

                  {!address.defaultType && (
                    <>
                      <span>|</span>
                      <button onClick={() => setDefault(address.id, "billing")}>
                        Set as default
                      </button>
                    </>
                  )}
                </div>

              </div>
            ))}
          </div>

        </section>
      </div>

      {/* PRODUCTS PAGE STYLE FOOTER */}
      <footer className="products-footer">
        <div className="footer-main">

          <div className="footer-column">
            <h3>Need Help</h3>
            <a href="/contact-details">Contact Us</a>
            <a href="/contact-details">Track Order</a>
            <a href="/contact-details">Returns & Refunds</a>
            <a href="/contact-details">FAQ&apos;s</a>
            <a href="/contact-details">Career</a>

            <div className="social-icons">
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
                <img src="/images/auth/Group 10.png" alt="Facebook" />
              </a>

              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
                <img src="/images/auth/Group 11.png" alt="Instagram" />
              </a>

              <a href="https://x.com/" target="_blank" rel="noreferrer">
                <img src="/images/auth/Group 12.png" alt="Twitter" />
              </a>

              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
                <img src="/images/auth/Group 13.png" alt="LinkedIn" />
              </a>
            </div>
          </div>

          <div className="footer-column">
            <h3>Company</h3>
            <a href="/products">About Us</a>
            <a href="/products">euphoria Blog</a>
            <a href="/products">euphoriastan</a>
            <a href="/contact-details">Collaboration</a>
            <a href="/contact-details">Media</a>
          </div>

          <div className="footer-column">
            <h3>More Info</h3>
            <a href="/contact-details">Term and Conditions</a>
            <a href="/contact-details">Privacy Policy</a>
            <a href="/contact-details">Shipping Policy</a>
            <a href="/products">Sitemap</a>
          </div>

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

            <h3 className="download-title">Download The App</h3>

            <div className="app-buttons">
              <a
                href="https://play.google.com/store"
                target="_blank"
                rel="noreferrer"
              >
                <img src="/images/auth/Group (2).png" alt="Google Play" />
              </a>

              <a
                href="https://www.apple.com/app-store/"
                target="_blank"
                rel="noreferrer"
              >
                <img src="/images/auth/Group.png" alt="App Store" />
              </a>
            </div>
          </div>

        </div>

        <details className="popular-categories">
          <summary>
            <span>Popular Categories</span>
            <img src="/images/auth/Icon.png" alt="Expand Categories" />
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

        <div className="footer-copyright">
          Copyright © 2023 Euphoria Folks Pvt Ltd. All rights reserved.
        </div>
      </footer>

      {/* CHANGE / ADD / EDIT MODAL */}
      {modal && (
        <div className="modal-overlay" onClick={() => setModal("")}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>

            <button className="modal-close" onClick={() => setModal("")}>
              ×
            </button>

            <h2>
              {modal === "change"
                ? `Change ${editField}`
                : modal === "add"
                  ? "Add New Address"
                  : "Edit Address"}
            </h2>

            <label>
              {modal === "change" ? editField : "Name"}
            </label>

            <input
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              placeholder="Enter details"
              type={editField === "Password" ? "password" : "text"}
            />

            <button
              className="save-button"
              onClick={() => {
                if (modal === "change") {
                  saveChange();
                } else if (modal === "add") {
                  addAddress();
                } else {
                  setAddresses((previous) =>
                    previous.map((item) =>
                      item.id === selectedAddress
                        ? { ...item, name: editValue }
                        : item
                    )
                  );
                  setModal("");
                }
              }}
            >
              Save Changes
            </button>

          </div>
        </div>
      )}

      <style jsx global>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: Arial, Helvetica, sans-serif;
          color: #373737;
        }

        button, input {
          font-family: inherit;
        }

        a {
          text-decoration: none;
          color: inherit;
        }

        .site-header {
          height: 74px;
          border-bottom: 1px solid #e5e5e5;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 7%;
          gap: 30px;
        }

        .logo img {
          width: 65px;
          height: auto;
          display: block;
        }

        .main-nav {
          display: flex;
          align-items: center;
          gap: 30px;
        }

        .main-nav a {
          font-size: 14px;
          color: #555;
        }

        .header-right {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .search-box {
          width: 185px;
          height: 35px;
          background: #f5f5f5;
          display: flex;
          align-items: center;
          padding: 0 12px;
          border-radius: 5px;
          margin-right: 42px;
        }

        .search-box svg {
          width: 15px;
          fill: none;
          stroke: #777;
          stroke-width: 1.5;
        }

        .search-box input {
          width: 100%;
          border: none;
          outline: none;
          background: transparent;
          padding-left: 8px;
          font-size: 12px;
        }

        .header-icon {
          width: 35px;
          height: 35px;
          border-radius: 7px;
          background: #f6f6f6;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .header-icon svg {
          width: 18px;
          height: 18px;
          fill: none;
          stroke: #777;
          stroke-width: 1.5;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .active-icon {
          background: #8c35e9;
        }

        .active-icon svg {
          stroke: white;
        }

        .breadcrumb {
          max-width: 1300px;
          margin: 0 auto;
          padding: 19px 25px;
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 12px;
          color: #777;
        }

        .breadcrumb strong {
          color: #333;
          font-weight: 500;
        }

        .account-layout {
          max-width: 1300px;
          margin: 18px auto 65px;
          padding: 0 25px;
          display: grid;
          grid-template-columns: 270px 1fr;
          gap: 38px;
          min-height: 760px;
        }

        .account-sidebar h2 {
          font-size: 21px;
          margin: 0 0 10px;
          padding-left: 14px;
          border-left: 4px solid #9135eb;
          font-weight: 700;
        }

        .welcome {
          color: #999;
          font-size: 11px;
          margin: 14px 0 23px;
        }

        .sidebar-links {
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .sidebar-link {
          height: 48px;
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 0 24px;
          font-size: 13px;
          color: #777;
          border-left: 2px solid transparent;
        }

        .sidebar-link svg {
          width: 16px;
          height: 16px;
          fill: none;
          stroke: #777;
          stroke-width: 1.5;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .sidebar-link.selected {
          background: #f5f5f5;
          border-left-color: #444;
          color: #555;
        }

        .account-content h1 {
          font-size: 21px;
          margin: 0 0 15px;
        }

        .section-heading,
        .address-heading h3 {
          font-size: 16px;
          margin: 0;
        }

        .contact-list {
          margin-top: 13px;
        }

        .contact-row {
          min-height: 65px;
          border-bottom: 1px solid #eeeeee;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
        }

        .contact-row div {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .contact-row span {
          font-size: 12px;
          color: #777;
        }

        .contact-row strong {
          font-size: 12px;
          font-weight: 600;
        }

        .contact-row button,
        .address-heading button {
          background: none;
          border: none;
          cursor: pointer;
          font-size: 12px;
          font-weight: 600;
          color: #333;
        }

        .address-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin: 20px 0;
        }

        .address-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 17px;
        }

        .address-card {
          background: #f6f6f6;
          border-radius: 10px;
          padding: 23px 29px;
          min-height: 188px;
        }

        .address-card h4 {
          font-size: 12px;
          margin: 0 0 15px;
          text-transform: none;
        }

        .address-card p {
          color: #888;
          font-size: 11px;
          line-height: 1.6;
          margin: 0 0 10px;
        }

        .address-card .address-text {
          min-height: 36px;
        }

        .address-tags {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          margin: 9px 0 16px;
        }

        .address-tags span {
          border: 1px solid #aaa;
          border-radius: 7px;
          padding: 5px 12px;
          color: #777;
          font-size: 10px;
        }

        .address-actions {
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 10px;
        }

        .address-actions button {
          border: none;
          background: none;
          padding: 0;
          font-size: 10px;
          cursor: pointer;
          color: #444;
        }

        .address-actions button:hover,
        .contact-row button:hover {
          color: #9135eb;
        }

        /* PRODUCTS PAGE FOOTER */
        .products-footer {
          width: 100%;
          background: #3c4141;
          color: #fff;
          padding: 55px 7% 30px;
        }

        .footer-main {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr 1.2fr 2.2fr;
          gap: 35px;
        }

        .footer-column {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 17px;
        }

        .footer-column h3 {
          color: #fff;
          font-size: 18px;
          font-weight: 600;
          margin: 0 0 8px;
        }

        .footer-column > a {
          color: #f0f0f0;
          font-size: 12px;
          line-height: 1.6;
          text-decoration: none;
        }

        .footer-column > a:hover {
          color: #fff;
        }

        .social-icons {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-top: 25px;
        }

        .social-icons a {
          width: 30px;
          height: 30px;
          background: #fff;
          border-radius: 7px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          padding: 4px;
        }

        .social-icons img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
        }

        .footer-location {
          gap: 14px;
        }

        .footer-location > a {
          color: #f0f0f0;
          font-size: 12px;
          line-height: 1.8;
        }

        .download-title {
          margin-top: 35px !important;
          margin-bottom: 8px !important;
        }

        .app-buttons {
          display: flex;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
        }

        .app-buttons a {
          display: block;
        }

        .app-buttons img {
          display: block;
          max-width: 145px;
          width: 100%;
          height: auto;
          object-fit: contain;
        }

        .popular-categories {
          max-width: 1200px;
          margin: 35px auto 0;
          border-top: 1px solid #666;
          border-bottom: 1px solid #666;
          padding: 20px 50px;
        }

        .popular-categories summary {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 17px;
          font-weight: bold;
          cursor: pointer;
          list-style: none;
        }

        .popular-categories summary::-webkit-details-marker {
          display: none;
        }

        .popular-categories summary img {
          width: 20px;
          height: 20px;
          object-fit: contain;
        }

        .popular-links {
          display: flex;
          flex-wrap: wrap;
          gap: 25px;
          padding-top: 20px;
          font-size: 12px;
        }

        .popular-links a {
          color: #f0f0f0;
        }

        .footer-copyright {
          text-align: center;
          font-size: 11px;
          font-weight: 600;
          margin-top: 32px;
          color: #fff;
        }

        /* MODAL */
        .modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 1000;
          background: rgba(0,0,0,.45);
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
        }

        .modal-box {
          width: 100%;
          max-width: 420px;
          background: white;
          border-radius: 12px;
          padding: 30px;
          position: relative;
        }

        .modal-box h2 {
          font-size: 20px;
          margin: 0 0 25px;
        }

        .modal-box label {
          display: block;
          font-size: 13px;
          margin-bottom: 9px;
        }

        .modal-box input {
          width: 100%;
          height: 43px;
          border: 1px solid #ddd;
          border-radius: 6px;
          padding: 0 12px;
          outline: none;
        }

        .modal-close {
          position: absolute;
          top: 12px;
          right: 15px;
          border: none;
          background: none;
          font-size: 25px;
          cursor: pointer;
        }

        .save-button {
          width: 100%;
          height: 43px;
          background: #9135eb;
          color: white;
          border: none;
          border-radius: 6px;
          margin-top: 20px;
          cursor: pointer;
        }

        @media (max-width: 900px) {
          .site-header {
            padding: 0 3%;
            gap: 15px;
          }

          .main-nav {
            gap: 13px;
          }

          .search-box {
            margin-right: 5px;
            width: 130px;
          }

          .account-layout {
            grid-template-columns: 210px 1fr;
            gap: 20px;
          }

          .footer-main {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .site-header {
            height: auto;
            min-height: 65px;
            padding: 12px 4%;
            flex-wrap: wrap;
          }

          .logo img {
            width: 55px;
          }

          .main-nav {
            order: 3;
            width: 100%;
            justify-content: space-between;
            gap: 8px;
          }

          .main-nav a {
            font-size: 11px;
          }

          .header-right {
            margin-left: auto;
          }

          .search-box {
            display: none;
          }

          .header-icon {
            width: 30px;
            height: 30px;
          }

          .breadcrumb {
            padding: 15px 5%;
          }

          .account-layout {
            display: flex;
            flex-direction: column;
            padding: 0 5%;
            margin-top: 10px;
            min-height: auto;
            margin-bottom: 45px;
          }

          .account-sidebar {
            width: 100%;
          }

          .sidebar-links {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
          }

          .sidebar-link {
            padding: 0 10px;
            height: 42px;
          }

          .account-content {
            margin-top: 20px;
          }

          .address-grid {
            grid-template-columns: 1fr;
          }

          .address-card {
            padding: 22px;
          }

          .footer-main {
            grid-template-columns: repeat(2, 1fr);
            gap: 35px 20px;
          }

          .footer-column h3 {
            font-size: 15px;
          }

          .footer-column > a,
          .footer-location > a {
            font-size: 11px;
          }

          .footer-location {
            grid-column: 1 / -1;
          }

          .download-title {
            margin-top: 20px !important;
          }

          .app-buttons img {
            max-width: 125px;
          }

          .popular-categories {
            padding: 18px 5px;
          }

          .popular-links {
            gap: 15px;
          }

          .footer-copyright {
            line-height: 1.7;
          }
        }
      `}</style>

    </main>
  );
}

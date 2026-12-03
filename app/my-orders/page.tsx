
"use client";

import { useState } from "react";

type Order = {
  id: number;
  number: string;
  name: string;
  color: string;
  quantity: number;
  total: string;
  image: string;
  status: string;
  date: string;
  delivery: string;
  payment: string;
};

const orders: Order[] = [
  {
    id: 1,
    number: "#123456789",
    name: "Black Printed T-shirt",
    color: "Pink",
    quantity: 1,
    total: "$23.00",
    image: "/images/auth/Product40.png",
    status: "Inprogress",
    date: "2 June 2023 2:40 PM",
    delivery: "8 June 2023",
    payment: "Cash on delivery",
  },
  {
    id: 2,
    number: "#123456789",
    name: "Printed blue & white Cote",
    color: "White",
    quantity: 1,
    total: "$143.00",
    image: "/images/auth/Frame 44.png",
    status: "Shipped",
    date: "2 June 2023 2:40 PM",
    delivery: "8 June 2023",
    payment: "Cash on delivery",
  },
  {
    id: 3,
    number: "#123456789",
    name: "Blue Shirt",
    color: "Blue",
    quantity: 1,
    total: "$93.00",
    image: "/images/auth/Product (2).png",
    status: "Inprogress",
    date: "2 June 2023 2:40 PM",
    delivery: "8 June 2023",
    payment: "Cash on delivery",
  },
  {
    id: 4,
    number: "#123456789",
    name: "Summer Casual Shirt",
    color: "Yellow",
    quantity: 1,
    total: "$78.00",
    image: "/images/auth/Product50.png",
    status: "Cancelled",
    date: "2 June 2023 2:40 PM",
    delivery: "8 June 2023",
    payment: "Cash on delivery",
  },
  {
    id: 5,
    number: "#123456789",
    name: "Classic White T-shirt",
    color: "White",
    quantity: 1,
    total: "$45.00",
    image: "/images/auth/Product51.png",
    status: "Completed",
    date: "2 June 2023 2:40 PM",
    delivery: "8 June 2023",
    payment: "Cash on delivery",
  },
];

export default function MyOrdersPage() {
  const [activeTab, setActiveTab] = useState("Active");
  const [selectedOrder, setSelectedOrder] = useState<number | null>(null);

  const filteredOrders = orders.filter((order) => {
    if (activeTab === "Active") {
      return order.status === "Inprogress" || order.status === "Shipped";
    }
    if (activeTab === "Cancelled") return order.status === "Cancelled";
    return order.status === "Completed";
  });

  return (
    <main className="orders-page">
      {/* HEADER */}
      <header className="orders-header">
        <a href="/" className="orders-logo">
          <img src="/images/auth/Logo.png" alt="Euphoria" />
        </a>

        <nav className="orders-nav">
          <a href="/">Shop</a>
          <a href="/products">Men</a>
          <a href="/products">Women</a>
          <a href="/products">Combos</a>
          <a href="/products">Joggers</a>
        </nav>

        <div className="orders-search">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4 4" />
          </svg>
          <input placeholder="Search" />
        </div>

        {/* THREE OUTLINE HEADER ICONS */}
        <div className="orders-icons">
          <a href="/wishlist" title="Wishlist" aria-label="Wishlist">
            <svg viewBox="0 0 24 24">
              <path d="M20.8 8.6c0 4.1-8.8 10-8.8 10s-8.8-5.9-8.8-10a4.4 4.4 0 0 1 8.8-1 4.4 4.4 0 0 1 8.8 1Z" />
            </svg>
          </a>

          <a href="/my-account" className="account-icon" title="Account" aria-label="Account">
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="8" r="3.5" />
              <path d="M5 20c.5-4 3.1-6 7-6s6.5 2 7 6" />
            </svg>
          </a>

          <a href="/cart" title="Cart" aria-label="Cart">
            <svg viewBox="0 0 24 24">
              <path d="M3 4h2l2.2 11h10.9l2-8H6" />
              <circle cx="9" cy="19" r="1" />
              <circle cx="17" cy="19" r="1" />
            </svg>
          </a>
        </div>
      </header>

      {/* BREADCRUMB */}
      <div className="orders-breadcrumb">
        <a href="/">Home</a>
        <span>›</span>
        <a href="/my-account">My Account</a>
        <span>›</span>
        <span>My Orders</span>
      </div>

      {/* MAIN CONTENT */}
      <section className="orders-layout">
        <aside className="orders-sidebar">
          <h2>
            <span className="purple-line"></span>
            Hello Jhanvi
          </h2>

          <p className="welcome-text">Welcome to your Account</p>

          <nav className="account-menu">
            <a href="/my-orders" className="selected">
              <svg viewBox="0 0 24 24">
                <path d="M5 4h14v16H5z" />
                <path d="M8 8h8M8 12h8M8 16h5" />
              </svg>
              My orders
            </a>

            <a href="/wishlist">
              <svg viewBox="0 0 24 24">
                <path d="M20.8 8.6c0 4.1-8.8 10-8.8 10s-8.8-5.9-8.8-10a4.4 4.4 0 0 1 8.8-1 4.4 4.4 0 0 1 8.8 1Z" />
              </svg>
              Wishlist
            </a>

            <a href="/my-account">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="8" r="3.5" />
                <path d="M5 20c.5-4 3.1-6 7-6s6.5 2 7 6" />
              </svg>
              My info
            </a>

            <a href="/login">
              <svg viewBox="0 0 24 24">
                <path d="M10 17l5-5-5-5M15 12H3M13 4h6a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6" />
              </svg>
              Sign out
            </a>
          </nav>
        </aside>

        {/* ORDERS CONTENT */}
        <section className="orders-content">
          <h1>My Orders</h1>

          <div className="order-tabs">
            {["Active", "Cancelled", "Completed"].map((tab) => (
              <button
                key={tab}
                className={activeTab === tab ? "active-tab" : ""}
                onClick={() => {
                  setActiveTab(tab);
                  setSelectedOrder(null);
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="orders-list">
            {filteredOrders.length === 0 ? (
              <div className="no-orders">
                <h2>No {activeTab} Orders</h2>
                <p>Your {activeTab.toLowerCase()} orders will appear here.</p>
                <a href="/products">Continue Shopping</a>
              </div>
            ) : (
              filteredOrders.map((order) => (
                <div className="order-card" key={order.id}>
                  <div className="order-information">
                    <div className="order-info-left">
                      <h3>Order no: {order.number}</h3>
                      <p>
                        <strong>Order Date :</strong> {order.date}
                      </p>
                      <p>
                        <strong>Estimated Delivery Date :</strong> {order.delivery}
                      </p>
                    </div>

                    <div className="order-info-right">
                      <p>
                        <strong>Order Status :</strong>{" "}
                        <span>{order.status}</span>
                      </p>
                      <p>
                        <strong>Payment Method :</strong>{" "}
                        <span>{order.payment}</span>
                      </p>
                    </div>
                  </div>

                  <div className="ordered-product">
                    <img
                      src={order.image}
                      alt={order.name}
                      className="order-product-image"
                    />

                    <div className="order-product-details">
                      <h3>{order.name}</h3>
                      <p><strong>Colour :</strong> {order.color}</p>
                      <p><strong>Qty :</strong> {order.quantity}</p>
                      <p><strong>Total :</strong> {order.total}</p>
                    </div>

                    <button
                      className="view-detail-button"
                      onClick={() =>
                        setSelectedOrder(
                          selectedOrder === order.id ? null : order.id
                        )
                      }
                    >
                      {selectedOrder === order.id ? "Hide Detail" : "View Detail"}
                    </button>
                  </div>

                  {selectedOrder === order.id && (
                    <div className="extra-order-details">
                      <h4>Order Details</h4>
                      <p>Order Number: {order.number}</p>
                      <p>Product: {order.name}</p>
                      <p>Colour: {order.color}</p>
                      <p>Quantity: {order.quantity}</p>
                      <p>Total Amount: {order.total}</p>
                      <p>Payment: {order.payment}</p>
                      <p>Order Status: {order.status}</p>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </section>
      </section>

      {/* COMPLETE FOOTER */}
      <footer className="orders-footer">
        <div className="footer-main">
          {/* NEED HELP */}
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
            <a href="/contact-details">Terms and Conditions</a>
            <a href="/contact-details">Privacy Policy</a>
            <a href="/contact-details">Shipping Policy</a>
            <a href="/products">Sitemap</a>
          </div>

          {/* LOCATION */}
          <div className="footer-column footer-location">
            <h3>Location</h3>
            <a href="mailto:support@euphoria.in">support@euphoria.in</a>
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
              <a href="https://play.google.com/store" target="_blank" rel="noreferrer">
                <img src="/images/auth/Group (2).png" alt="Google Play" />
              </a>
              <a href="https://www.apple.com/app-store/" target="_blank" rel="noreferrer">
                <img src="/images/auth/Group.png" alt="App Store" />
              </a>
            </div>
          </div>
        </div>

        <details className="popular-categories">
          <summary>
            <span>Popular Categories</span>
            <img src="/images/auth/Icon.png" alt="" />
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

      {/* CSS */}
      <style jsx>{`
        * {
          box-sizing: border-box;
        }

        .orders-page {
          width: 100%;
          background: #fff;
          color: #3c3c3c;
          font-family: Arial, sans-serif;
        }

        /* HEADER */
        .orders-header {
          min-height: 75px;
          padding: 0 7%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
          border-bottom: 1px solid #eee;
        }

        .orders-logo img {
          width: 100px;
          height: 48px;
          object-fit: contain;
        }

        .orders-nav {
          display: flex;
          gap: 30px;
        }

        .orders-nav a {
          color: #555;
          text-decoration: none;
          font-size: 15px;
        }

        .orders-search {
          width: 185px;
          height: 36px;
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 0 12px;
          background: #f5f5f5;
          border-radius: 7px;
        }

        .orders-search svg {
          width: 17px;
          height: 17px;
          fill: none;
          stroke: #777;
          stroke-width: 1.6;
          stroke-linecap: round;
        }

        .orders-search input {
          width: 100%;
          border: none;
          outline: none;
          background: transparent;
          font-size: 12px;
        }

        /* THREE HEADER ICONS */
        .orders-icons {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .orders-icons a {
          width: 36px;
          height: 36px;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #f5f5f5;
          border-radius: 8px;
          text-decoration: none;
        }

        .orders-icons svg {
          width: 19px;
          height: 19px;
          fill: none;
          stroke: #777;
          stroke-width: 1.5;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .orders-icons .account-icon {
          background: #9135ef;
        }

        .orders-icons .account-icon svg {
          stroke: #fff;
        }

        /* BREADCRUMB */
        .orders-breadcrumb {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 17px 7%;
          font-size: 12px;
        }

        .orders-breadcrumb a {
          color: #777;
          text-decoration: none;
        }

        /* MAIN LAYOUT */
        .orders-layout {
          max-width: 1150px;
          margin: 20px auto 65px;
          padding: 0 20px;
          display: grid;
          grid-template-columns: 245px 1fr;
          gap: 42px;
          min-height: 740px;
        }

        /* SIDEBAR */
        .orders-sidebar h2 {
          display: flex;
          align-items: center;
          gap: 11px;
          font-size: 21px;
          margin: 0;
        }

        .purple-line {
          display: inline-block;
          width: 5px;
          height: 21px;
          background: #9135ef;
          border-radius: 5px;
          flex-shrink: 0;
        }

        .welcome-text {
          color: #888;
          font-size: 12px;
          margin: 12px 0 28px;
        }

        .account-menu {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .account-menu a {
          height: 39px;
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 0 13px;
          color: #777;
          font-size: 13px;
          text-decoration: none;
          border-radius: 5px;
        }

        .account-menu svg {
          width: 18px;
          height: 18px;
          fill: none;
          stroke: currentColor;
          stroke-width: 1.5;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .account-menu a.selected {
          background: #f5f5f5;
          border-left: 2px solid #333;
          color: #333;
        }

        /* ORDERS CONTENT */
        .orders-content h1 {
          font-size: 22px;
          margin: 0 0 25px;
        }

        .order-tabs {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border-bottom: 2px solid #eee;
          margin-bottom: 35px;
        }

        .order-tabs button {
          height: 38px;
          border: none;
          background: white;
          color: #444;
          font-size: 15px;
          cursor: pointer;
          font-weight: 500;
        }

        .order-tabs button.active-tab {
          background: #f6f6f6;
          border-bottom: 2px solid #333;
          font-weight: bold;
        }

        /* ORDER CARD */
        .order-card {
          margin-bottom: 20px;
          border-bottom: 1px solid #eee;
        }

        .order-information {
          min-height: 95px;
          background: #f6f6f6;
          border-radius: 6px;
          padding: 20px 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
        }

        .order-info-left h3 {
          font-size: 14px;
          margin: 0 0 11px;
        }

        .order-info-left p,
        .order-info-right p {
          font-size: 10px;
          color: #aaa;
          margin: 0 0 7px;
        }

        .order-info-left strong,
        .order-info-right strong {
          color: #888;
          font-weight: 500;
        }

        .order-info-right {
          text-align: right;
          padding-top: 25px;
        }

        .ordered-product {
          min-height: 110px;
          display: grid;
          grid-template-columns: 68px 1fr 105px;
          align-items: center;
          gap: 17px;
          padding: 15px 0;
        }

        .order-product-image {
          width: 68px;
          height: 68px;
          object-fit: cover;
          border-radius: 3px;
        }

        .order-product-details h3 {
          font-size: 12px;
          margin: 0 0 8px;
          font-weight: 600;
        }

        .order-product-details p {
          font-size: 10px;
          color: #777;
          margin: 0 0 5px;
        }

        .order-product-details strong {
          color: #444;
        }

        .view-detail-button {
          width: 101px;
          height: 36px;
          border: none;
          border-radius: 6px;
          background: #9135ef;
          color: white;
          font-size: 12px;
          cursor: pointer;
        }

        .view-detail-button:hover {
          background: #7621d0;
        }

        .extra-order-details {
          background: #fafafa;
          padding: 15px 20px;
          margin: 0 0 15px 85px;
          border-radius: 6px;
          font-size: 12px;
          line-height: 1.8;
        }

        .extra-order-details h4 {
          margin: 0 0 8px;
        }

        .extra-order-details p {
          margin: 3px 0;
        }

        .no-orders {
          text-align: center;
          padding: 70px 15px;
        }

        .no-orders h2 {
          font-size: 21px;
        }

        .no-orders p {
          color: #888;
          font-size: 13px;
        }

        .no-orders a {
          display: inline-block;
          padding: 12px 22px;
          background: #9135ef;
          color: white;
          text-decoration: none;
          border-radius: 6px;
          font-size: 12px;
          margin-top: 10px;
        }

        /* FOOTER */
        .orders-footer {
          width: 100%;
          background: #3c4141;
          color: #fff;
          padding: 55px 7% 27px;
          margin: 0;
        }

        .orders-footer * {
          box-sizing: border-box;
        }

        .orders-footer .footer-main {
          max-width: 1100px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1fr 1.15fr 2.1fr;
          gap: 30px;
        }

        .orders-footer .footer-column {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 15px;
        }

        .orders-footer .footer-column h3 {
          color: #fff;
          font-size: 19px;
          margin: 0 0 8px;
        }

        .orders-footer .footer-column a {
          color: #d9d9d9;
          text-decoration: none;
          font-size: 12px;
          line-height: 1.7;
          margin: 0;
        }

        .orders-footer .footer-column a:hover {
          color: #fff;
        }

        .orders-footer .social-icons {
          display: flex;
          gap: 9px;
          margin-top: 25px;
        }

        .orders-footer .social-icons a {
          width: 30px;
          height: 30px;
          background: #fff;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .orders-footer .social-icons img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .orders-footer .footer-location {
          gap: 14px;
        }

        .orders-footer .footer-location .download-title {
          margin-top: 25px;
          margin-bottom: 5px;
        }

        .orders-footer .app-buttons {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 15px;
        }

        .orders-footer .app-buttons a {
          display: inline-block;
        }

        .orders-footer .app-buttons img {
          display: block;
          max-width: 145px;
          height: auto;
          object-fit: contain;
        }

        .orders-footer .popular-categories {
          max-width: 1100px;
          margin: 35px auto 0;
          border-top: 1px solid #647070;
          border-bottom: 1px solid #647070;
        }

        .orders-footer .popular-categories summary {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 22px 10px;
          font-size: 19px;
          font-weight: bold;
          color: #fff;
          cursor: pointer;
          list-style: none;
        }

        .orders-footer .popular-categories summary::-webkit-details-marker {
          display: none;
        }

        .orders-footer .popular-categories summary img {
          width: 18px;
          height: 18px;
          object-fit: contain;
        }

        .orders-footer .popular-links {
          display: flex;
          flex-wrap: wrap;
          gap: 25px;
          padding: 0 10px 20px;
        }

        .orders-footer .popular-links a {
          color: #fff;
          text-decoration: none;
          font-size: 12px;
        }

        .orders-footer .popular-links a:hover {
          text-decoration: underline;
        }

        .orders-footer .footer-copyright {
          color: #fff;
          text-align: center;
          font-size: 11px;
          font-weight: bold;
          margin: 32px 0 0;
        }

        /* TABLET */
        @media (max-width: 850px) {
          .orders-header {
            padding: 12px 4%;
            flex-wrap: wrap;
          }

          .orders-nav {
            order: 3;
            width: 100%;
            justify-content: center;
            gap: 17px;
          }

          .orders-search {
            display: none;
          }

          .orders-layout {
            grid-template-columns: 1fr;
            gap: 25px;
          }

          .account-menu {
            flex-direction: row;
            flex-wrap: wrap;
          }

          .orders-footer .footer-main {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        /* MOBILE */
        @media (max-width: 550px) {
          .order-information {
            padding: 15px;
            flex-direction: column;
            align-items: flex-start;
          }

          .order-info-right {
            padding-top: 0;
            text-align: left;
          }

          .ordered-product {
            grid-template-columns: 60px 1fr;
            gap: 12px;
          }

          .order-product-image {
            width: 60px;
            height: 65px;
          }

          .view-detail-button {
            grid-column: 2;
            margin-bottom: 10px;
          }

          .extra-order-details {
            margin-left: 0;
          }

          .orders-footer {
            padding: 35px 5% 20px;
          }

          .orders-footer .footer-main {
            grid-template-columns: 1fr 1fr;
            gap: 30px 15px;
          }

          .orders-footer .footer-location {
            grid-column: 1 / -1;
          }

          .orders-nav {
            gap: 12px;
          }

          .orders-nav a {
            font-size: 12px;
          }

          .orders-footer .app-buttons img {
            max-width: 125px;
          }
        }

        @media (max-width: 350px) {
          .orders-footer .footer-main {
            grid-template-columns: 1fr;
          }

          .orders-footer .footer-location {
            grid-column: auto;
          }
        }
      `}</style>
    </main>
  );
}

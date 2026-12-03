
"use client";

import { useState } from "react";

const initialProducts = [
  {
    id: 1,
    name: "Printed white cote",
    color: "White",
    quantity: 1,
    price: "$29.00",
    image: "/images/auth/Frame 44.png",
  },
  {
    id: 2,
    name: "Men Blue Shirt",
    color: "Blue",
    quantity: 1,
    price: "$29.00",
    image: "/images/auth/Product (2).png",
  },
];

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="none">
      <path d="M20.8 8.7c0 4.2-8.8 10.2-8.8 10.2S3.2 12.9 3.2 8.7a4.5 4.5 0 0 1 8.8-1.1 4.5 4.5 0 0 1 8.8 1.1Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="none">
      <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5 20c0-3.7 3-6 7-6s7 2.3 7 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="none">
      <path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.5L21 8H6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="10" cy="20" r="1.2" fill="currentColor" />
      <circle cx="18" cy="20" r="1.2" fill="currentColor" />
    </svg>
  );
}

function OrdersIcon() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="none">
      <rect x="5" y="7" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M9 7V5a3 3 0 0 1 6 0v2M12 12v4m-2-2h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="none">
      <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M5 20c0-3.5 3-6 7-6s7 2.5 7 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function SignOutIcon() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="none">
      <path d="M10 4H5v16h5M14 8l4 4-4 4m4-4H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function WishlistIcon() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="none">
      <path d="M20.5 8.7c0 4.2-8.5 10-8.5 10s-8.5-5.8-8.5-10a4.3 4.3 0 0 1 8.5-1.1 4.3 4.3 0 0 1 8.5 1.1Z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export default function OrderDetailPage() {
  const [products, setProducts] = useState(initialProducts);

  const removeProduct = (id: number) => {
    setProducts((previous) =>
      previous.filter((product) => product.id !== id)
    );
  };

  return (
    <main className="order-detail-page">

      {/* HEADER */}
      <header className="detail-header">
        <a href="/" className="detail-logo">
          <img src="/images/auth/Logo.png" alt="Euphoria" />
        </a>

        <nav className="detail-nav">
          <a href="/">Shop</a>
          <a href="/products">Men</a>
          <a href="/products">Women</a>
          <a href="/products">Combos</a>
          <a href="/products">Joggers</a>
        </nav>

        <div className="detail-search">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none">
            <circle cx="10.8" cy="10.8" r="6.5" stroke="currentColor" strokeWidth="1.7" />
            <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
          <input placeholder="Search" />
        </div>

        <div className="detail-header-icons">
          <a href="/wishlist" aria-label="Wishlist">
            <HeartIcon />
          </a>
          <a href="/my-account" className="purple-user" aria-label="Account">
            <UserIcon />
          </a>
          <a href="/cart" aria-label="Cart">
            <CartIcon />
          </a>
        </div>
      </header>

      {/* BREADCRUMB */}
      <div className="detail-breadcrumb">
        <a href="/">Home</a>
        <span>›</span>
        <a href="/my-account">My Account</a>
        <span>›</span>
        <span>Order Detail</span>
      </div>

      {/* MAIN LAYOUT */}
      <section className="detail-layout">

        {/* SIDEBAR */}
        <aside className="detail-sidebar">
          <h2>
            <span className="purple-line"></span>
            Hello Jhanvi
          </h2>

          <p className="welcome-text">
            Welcome to your Account
          </p>

          <nav className="detail-account-menu">
            <a href="/my-orders" className="selected">
              <OrdersIcon />
              <span>My orders</span>
            </a>

            <a href="/wishlist">
              <WishlistIcon />
              <span>Wishlist</span>
            </a>

            <a href="/my-account">
              <InfoIcon />
              <span>My info</span>
            </a>

            <a href="/login">
              <SignOutIcon />
              <span>Sign out</span>
            </a>
          </nav>
        </aside>

        {/* ORDER CONTENT */}
        <section className="detail-content">

          <h1 className="detail-heading">
            <a href="/my-orders" aria-label="Back to orders">‹</a>
            Order Details
          </h1>

          {/* ORDER SUMMARY */}
          <div className="order-summary">
            <div>
              <h3>Order no: #123456789</h3>
              <p>Placed On 2 June 2023 2:40 PM</p>
            </div>

            <div className="summary-total">
              <span>Total :</span>
              <strong>$143.00</strong>
            </div>
          </div>

          {/* TRACKING PROGRESS */}
          <div className="tracking-section">
            <div className="tracking-line">
              <div className="tracking-progress"></div>

              <div className="tracking-step completed">
                <span className="tracking-dot"></span>
                <p>Order Placed</p>
              </div>

              <div className="tracking-step current">
                <span className="tracking-dot"></span>
                <p>Inprogress</p>
              </div>

              <div className="tracking-step">
                <span className="tracking-dot"></span>
                <p>shipped</p>
              </div>

              <div className="tracking-step">
                <span className="tracking-dot"></span>
                <p>Delivered</p>
              </div>
            </div>
          </div>

          {/* ORDER UPDATE */}
          <div className="order-update">
            <span>8 June 2023 3:40 PM</span>
            <strong>
              Your order has been successfully verified.
            </strong>
          </div>

          {/* PRODUCTS */}
          <div className="detail-products">
            {products.length === 0 ? (
              <p className="no-products">No products in this order.</p>
            ) : (
              products.map((product) => (
                <div className="detail-product" key={product.id}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="detail-product-image"
                  />

                  <div className="detail-product-info">
                    <h3>{product.name}</h3>
                    <p>
                      <strong>Color :</strong> {product.color}
                    </p>
                  </div>

                  <div className="detail-quantity">
                    <strong>Qty :</strong> {product.quantity}
                  </div>

                  <div className="detail-price">
                    {product.price}
                  </div>

                  <button
                    className="remove-detail-product"
                    onClick={() => removeProduct(product.id)}
                    aria-label="Remove product"
                  >
                    ×
                  </button>
                </div>
              ))
            )}
          </div>

        </section>
      </section>

      {/* FOOTER */}
      <footer className="products-footer">

        <div className="footer-main">

          {/* NEED HELP */}
          <div className="footer-column">
            <h3>Need Help</h3>
            <a href="/contact-details">Contact Us</a>
            <a href="/contact-details">Track Order</a>
            <a href="/contact-details">Returns & Refunds</a>
            <a href="/contact-details">FAQ's</a>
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
            <a href="/contact-details">Term and Conditions</a>
            <a href="/contact-details">Privacy Policy</a>
            <a href="/contact-details">Shipping Policy</a>
            <a href="/products">Sitemap</a>
          </div>

          {/* LOCATION */}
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

        {/* POPULAR CATEGORIES */}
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

        {/* COPYRIGHT */}
        <div className="footer-copyright">
          Copyright © 2023 Euphoria Folks Pvt Ltd. All rights reserved.
        </div>

      </footer>

      {/* CSS */}
      <style jsx>{`

        * {
          box-sizing: border-box;
        }

        .order-detail-page {
          width: 100%;
          background: white;
          color: #3c3c3c;
          font-family: Arial, sans-serif;
        }

        /* HEADER */

        .detail-header {
          min-height: 80px;
          padding: 0 7%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
          border-bottom: 1px solid #eee;
        }

        .detail-logo img {
          width: 100px;
          height: 50px;
          object-fit: contain;
        }

        .detail-nav {
          display: flex;
          gap: 30px;
        }

        .detail-nav a {
          text-decoration: none;
          color: #555;
          font-size: 15px;
        }

        .detail-search {
          width: 200px;
          height: 35px;
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 0 12px;
          background: #f5f5f5;
          border-radius: 6px;
          color: #777;
        }

        .detail-search input {
          width: 100%;
          border: none;
          outline: none;
          background: transparent;
          font-size: 12px;
        }

        .detail-header-icons {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .detail-header-icons a {
          width: 38px;
          height: 35px;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #f5f5f5;
          color: #777;
          border-radius: 7px;
          text-decoration: none;
        }

        .detail-header-icons .purple-user {
          background: #9135ef;
          color: white;
        }

        /* BREADCRUMB */

        .detail-breadcrumb {
          padding: 18px 7%;
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 13px;
        }

        .detail-breadcrumb a {
          text-decoration: none;
          color: #777;
        }

        /* LAYOUT */

        .detail-layout {
          max-width: 1150px;
          margin: 20px auto 70px;
          padding: 0 20px;
          display: grid;
          grid-template-columns: 245px 1fr;
          gap: 42px;
          min-height: 670px;
        }

        /* SIDEBAR */

        .detail-sidebar h2 {
          display: flex;
          align-items: center;
          gap: 11px;
          font-size: 22px;
          margin: 0;
        }

        .purple-line {
          width: 5px;
          height: 22px;
          display: inline-block;
          border-radius: 5px;
          background: #9135ef;
          flex-shrink: 0;
        }

        .welcome-text {
          color: #888;
          font-size: 12px;
          margin: 13px 0 28px;
        }

        .detail-account-menu {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .detail-account-menu a {
          height: 40px;
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 0 13px;
          text-decoration: none;
          color: #777;
          font-size: 13px;
          border-radius: 5px;
        }

        .detail-account-menu a.selected {
          background: #f5f5f5;
          border-left: 2px solid #333;
        }

        .detail-account-menu svg {
          color: #777;
          flex-shrink: 0;
        }

        /* ORDER HEADING */

        .detail-heading {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 22px;
          margin: 0 0 35px;
        }

        .detail-heading a {
          font-size: 30px;
          font-weight: 300;
          color: #444;
          text-decoration: none;
          line-height: 1;
        }

        /* ORDER SUMMARY */

        .order-summary {
          min-height: 81px;
          padding: 20px 35px;
          background: #f6f6f6;
          border-radius: 7px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .order-summary h3 {
          font-size: 14px;
          margin: 0 0 9px;
        }

        .order-summary p {
          color: #888;
          font-size: 12px;
          margin: 0;
        }

        .summary-total {
          font-size: 13px;
          display: flex;
          gap: 4px;
        }

        .summary-total strong {
          font-weight: bold;
        }

        /* TRACKING */

        .tracking-section {
          padding: 38px 30px 25px;
        }

        .tracking-line {
          position: relative;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          max-width: 440px;
          margin: auto;
        }

        .tracking-progress {
          position: absolute;
          height: 3px;
          background: #bdbdbd;
          top: 6px;
          left: 0;
          right: 0;
        }

        .tracking-step {
          position: relative;
          z-index: 1;
          width: 25%;
          display: flex;
          align-items: center;
          flex-direction: column;
        }

        .tracking-dot {
          width: 12px;
          height: 12px;
          background: #bcbcbc;
          border-radius: 50%;
          border: 1px solid #bcbcbc;
        }

        .tracking-step.completed .tracking-dot {
          width: 15px;
          height: 15px;
          background: #3d4242;
          border-color: #3d4242;
          margin-top: -1px;
        }

        .tracking-step.current .tracking-dot {
          width: 16px;
          height: 16px;
          background: #3d4242;
          border: 4px solid #c7c7c7;
          margin-top: -1px;
          box-shadow: 0 0 0 1px #aaa;
        }

        .tracking-step p {
          font-size: 10px;
          font-weight: bold;
          color: #333;
          margin: 11px 0 0;
          white-space: nowrap;
        }

        .tracking-step:last-child p {
          color: #aaa;
          font-weight: normal;
        }

        /* ORDER UPDATE */

        .order-update {
          width: 80%;
          min-height: 52px;
          margin: 22px auto 58px;
          padding: 12px 20px;
          display: flex;
          align-items: center;
          gap: 28px;
          background: #f6f6f6;
          border: 1px solid #eee;
          border-radius: 7px;
          position: relative;
          font-size: 11px;
        }

        .order-update::before {
          content: "";
          position: absolute;
          top: -10px;
          left: 18%;
          width: 18px;
          height: 18px;
          background: #f6f6f6;
          border-left: 1px solid #eee;
          border-top: 1px solid #eee;
          transform: rotate(45deg);
        }

        .order-update span {
          color: #777;
          white-space: nowrap;
        }

        .order-update strong {
          font-weight: 500;
        }

        /* PRODUCTS */

        .detail-products {
          background: #f6f6f6;
          border-radius: 7px;
          padding: 15px 35px;
        }

        .detail-product {
          min-height: 112px;
          display: grid;
          grid-template-columns: 77px minmax(130px, 1fr) 75px 100px 20px;
          gap: 20px;
          align-items: start;
          padding: 16px 0;
        }

        .detail-product + .detail-product {
          border-top: 1px solid #ccc;
        }

        .detail-product-image {
          width: 77px;
          height: 77px;
          object-fit: cover;
          border-radius: 3px;
        }

        .detail-product-info h3 {
          font-size: 15px;
          margin: 3px 0 9px;
        }

        .detail-product-info p {
          font-size: 14px;
          color: #777;
          margin: 0;
        }

        .detail-product-info strong,
        .detail-quantity strong {
          color: #444;
        }

        .detail-quantity {
          font-size: 14px;
          white-space: nowrap;
          padding-top: 3px;
          color: #777;
        }

        .detail-price {
          font-size: 15px;
          font-weight: bold;
          color: #888;
          padding-top: 3px;
          white-space: nowrap;
        }

        .remove-detail-product {
          border: none;
          background: transparent;
          color: #444;
          font-size: 24px;
          font-weight: 300;
          cursor: pointer;
          line-height: 1;
          padding: 0;
        }

        .no-products {
          padding: 25px;
          text-align: center;
          color: #888;
        }

        /* FOOTER - FIXED BACKGROUND */

        .products-footer {
          width: 100%;
          display: block;
          background: #3c4141 !important;
          color: #fff !important;
          padding: 55px 7% 27px;
          margin: 0;
        }

        .products-footer * {
          box-sizing: border-box;
        }

        .footer-main {
          max-width: 1100px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1fr 1.15fr 2.1fr;
          gap: 30px;
        }

        .footer-column {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 17px;
        }

        .footer-column h3 {
          color: white;
          font-size: 19px;
          font-weight: 600;
          margin: 0 0 8px;
        }

        .footer-column a {
          color: white !important;
          text-decoration: none;
          font-size: 12px;
          line-height: 1.7;
          margin: 0;
          transition: opacity 0.2s ease;
        }

        .footer-column a:hover {
          opacity: 0.7;
        }

        /* SOCIAL ICONS */

        .social-icons {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-top: 37px;
        }

        .social-icons a {
          width: 28px;
          height: 28px;
          background: white;
          border-radius: 7px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .social-icons img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
        }

        /* LOCATION */

        .footer-location {
          gap: 14px;
        }

        .footer-location a {
          max-width: 100%;
          overflow-wrap: break-word;
        }

        .footer-location .download-title {
          margin: 28px 0 5px;
          font-size: 19px;
        }

        /* APP BUTTONS */

        .app-buttons {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 15px;
        }

        .app-buttons a {
          display: block;
        }

        .app-buttons img {
          width: 135px;
          max-width: 100%;
          height: auto;
          display: block;
          object-fit: contain;
        }

        /* POPULAR CATEGORIES */

        .popular-categories {
          display: block;
          max-width: 1100px;
          margin: 30px auto 0;
          border-top: 1px solid #657070;
          border-bottom: 1px solid #657070;
          background: transparent;
          color: white;
        }

        .popular-categories summary {
          padding: 20px 10px;
          font-size: 17px;
          font-weight: bold;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: space-between;
          list-style: none;
        }

        .popular-categories summary::-webkit-details-marker {
          display: none;
        }

        .popular-categories summary img {
          width: 18px;
          height: 18px;
          object-fit: contain;
        }

        .popular-links {
          display: flex;
          flex-wrap: wrap;
          gap: 25px;
          padding: 0 10px 20px;
        }

        .popular-links a {
          color: white !important;
          text-decoration: none;
          font-size: 12px;
        }

        .popular-links a:hover {
          text-decoration: underline;
        }

        /* COPYRIGHT */

        .footer-copyright {
          max-width: 1100px;
          margin: 32px auto 0;
          text-align: center;
          color: white;
          font-size: 11px;
          font-weight: bold;
          line-height: 1.7;
        }

        /* RESPONSIVE */

        @media (max-width: 850px) {

          .detail-header {
            height: auto;
            padding: 12px 4%;
            flex-wrap: wrap;
          }

          .detail-nav {
            order: 3;
            width: 100%;
            justify-content: center;
            gap: 17px;
          }

          .detail-search {
            display: none;
          }

          .detail-layout {
            grid-template-columns: 1fr;
            gap: 25px;
          }

          .detail-account-menu {
            flex-direction: row;
            flex-wrap: wrap;
          }

          .detail-product {
            grid-template-columns: 65px minmax(100px, 1fr) 55px 75px 18px;
            gap: 10px;
          }

          .detail-product-image {
            width: 65px;
            height: 70px;
          }

          .footer-main {
            grid-template-columns: repeat(2, 1fr);
            gap: 35px 25px;
          }

        }

        @media (max-width: 550px) {

          .detail-product {
            grid-template-columns: 60px 1fr 18px;
            gap: 10px;
          }

          .detail-product-image {
            width: 60px;
            height: 65px;
          }

          .detail-quantity,
          .detail-price {
            grid-column: 2;
          }

          .remove-detail-product {
            grid-column: 3;
            grid-row: 1;
          }

          .detail-products {
            padding: 12px;
          }

          .order-summary {
            padding: 15px;
          }

          .order-update {
            width: 100%;
            gap: 10px;
            flex-wrap: wrap;
          }

          .tracking-section {
            padding-left: 5px;
            padding-right: 5px;
          }

          .footer-main {
            grid-template-columns: 1fr 1fr;
            gap: 30px 15px;
          }

          .footer-location {
            grid-column: 1 / -1;
          }

          .detail-nav {
            gap: 12px;
          }

          .detail-nav a {
            font-size: 12px;
          }

          .products-footer {
            padding: 40px 5% 22px;
          }

          .footer-column h3 {
            font-size: 16px;
          }

          .footer-column a {
            font-size: 11px;
          }

          .app-buttons {
            gap: 10px;
          }

          .app-buttons img {
            width: 115px;
          }

          .popular-categories summary {
            font-size: 15px;
          }

          .popular-links {
            gap: 15px;
          }

          .footer-copyright {
            font-size: 10px;
          }

        }

      `}</style>

    </main>
  );
}

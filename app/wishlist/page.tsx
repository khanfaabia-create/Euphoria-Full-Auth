
"use client";

import { useState } from "react";

type WishlistProduct = {
  id: number;
  name: string;
  color: string;
  price: number;
  image: string;
};

export default function WishlistPage() {
  const [products, setProducts] = useState<WishlistProduct[]>([
    {
      id: 1,
      name: "Blue Flower Print Crop Top",
      color: "Yellow",
      price: 29,
      image: "/images/auth/Product40.png",
    },
    {
      id: 2,
      name: "Yellow Flower Print Dress",
      color: "Yellow",
      price: 78,
      image: "/images/auth/Frame 44.png",
    },
    {
      id: 3,
      name: "White Hoodie long sleeve",
      color: "White",
      price: 134,
      image: "/images/auth/Product (2).png",
    },
    {
      id: 4,
      name: "Brown men’s long sleeve T-shirt",
      color: "Brown",
      price: 93,
      image: "/images/auth/Product50.png",
    },
  ]);

  const [cartItems, setCartItems] = useState<number[]>([]);

  const removeProduct = (id: number) => {
    setProducts((previous) =>
      previous.filter((product) => product.id !== id)
    );
  };

  const addToCart = (id: number) => {
    setCartItems((previous) =>
      previous.includes(id) ? previous : [...previous, id]
    );
  };

  return (
    <main className="wishlist-page">

      {/* HEADER */}
      <header className="wishlist-header">
        <a href="/" className="wishlist-logo">
          <img src="/images/auth/Logo.png" alt="Euphoria" />
        </a>

        <nav className="wishlist-nav">
          <a href="/">Shop</a>
          <a href="/products">Men</a>
          <a href="/products">Women</a>
          <a href="/products">Combos</a>
          <a href="/products">Joggers</a>
        </nav>

        <div className="wishlist-search">
          <span>⌕</span>
          <input placeholder="Search" />
        </div>

        <div className="wishlist-header-icons">

          {/* THIN OUTLINE HEART ICON */}
          <a href="/wishlist" title="Wishlist" aria-label="Wishlist">
            <svg className="wishlist-heart" viewBox="0 0 24 24">
              <path d="M20.8 8.6c0 4.1-8.8 10-8.8 10s-8.8-5.9-8.8-10a4.4 4.4 0 0 1 8.8-1 4.4 4.4 0 0 1 8.8 1Z" />
            </svg>
          </a>

          <a href="/contact-details" title="My Account" className="account-icon">
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="8" r="3.5" />
              <path d="M5 20c.5-4 3.1-6 7-6s6.5 2 7 6" />
            </svg>
          </a>

          <a href="/cart" title="Cart">
            <svg viewBox="0 0 24 24">
              <path d="M3 4h2l2.2 11h10.9l2-8H6" />
              <circle cx="9" cy="19" r="1" />
              <circle cx="17" cy="19" r="1" />
            </svg>
          </a>

        </div>
      </header>

      {/* BREADCRUMB */}
      <div className="wishlist-breadcrumb">
        <a href="/">Home</a>
        <span>›</span>
        <a href="/contact-details">My Account</a>
        <span>›</span>
        <span>Wishlist</span>
      </div>

      {/* MAIN CONTENT */}
      <section className="wishlist-container">

        {/* SIDEBAR */}
        <aside className="wishlist-sidebar">
          <h2><span></span>Hello Jhanvi</h2>
          <p>Welcome to your Account</p>

          <nav className="account-menu">

            <a href="/my-orders">
              <svg viewBox="0 0 24 24">
                <path d="M6 8h12v12H6zM9 8V5a3 3 0 0 1 6 0v3" />
                <path d="M9 13h6M9 16h4" />
              </svg>
              <span>My orders</span>
            </a>

            {/* SIDEBAR THIN OUTLINE HEART */}
            <a href="/wishlist" className="active">
              <svg viewBox="0 0 24 24" className="menu-heart">
                <path d="M20.8 8.6c0 4.1-8.8 10-8.8 10s-8.8-5.9-8.8-10a4.4 4.4 0 0 1 8.8-1 4.4 4.4 0 0 1 8.8 1Z" />
              </svg>
              <span>Wishlist</span>
            </a>

            <a href="/contact-details">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="8" r="3.5" />
                <path d="M5 20c.5-4 3.1-6 7-6s6.5 2 7 6" />
              </svg>
              <span>My info</span>
            </a>

            <a href="/login">
              <svg viewBox="0 0 24 24">
                <path d="M10 17l5-5-5-5M15 12H3" />
                <path d="M13 4h6a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6" />
              </svg>
              <span>Sign out</span>
            </a>

          </nav>
        </aside>

        {/* WISHLIST PRODUCTS */}
        <section className="wishlist-content">
          <h1>Wishlist</h1>

          {products.length === 0 ? (
            <div className="empty-wishlist">
              <h2>Your Wishlist is Empty!</h2>
              <p>Add your favourite products to your wishlist.</p>
              <a href="/products">Continue Shopping</a>
            </div>
          ) : (
            <div className="wishlist-list">
              {products.map((product) => (
                <div className="wishlist-product" key={product.id}>

                  <button
                    className="remove-product"
                    onClick={() => removeProduct(product.id)}
                    aria-label="Remove product"
                  >
                    ×
                  </button>

                  <img
                    className="wishlist-product-image"
                    src={product.image}
                    alt={product.name}
                  />

                  <div className="wishlist-product-info">
                    <h3>{product.name}</h3>
                    <p><strong>Color :</strong> {product.color}</p>
                    <p><strong>Quantity :</strong> 1</p>
                  </div>

                  <div className="wishlist-price">
                    ${product.price.toFixed(2)}
                  </div>

                  <button
                    className="add-cart-button"
                    onClick={() => addToCart(product.id)}
                  >
                    {cartItems.includes(product.id)
                      ? "Added to cart ✓"
                      : "Add to cart"}
                  </button>

                </div>
              ))}
            </div>
          )}
        </section>
      </section>

      {/* FOOTER */}
      <footer className="wishlist-footer">

        <div className="footer-main">

          {/* NEED HELP */}
          <div className="footer-column">
            <h3>Need Help</h3>
            <a href="/contact-details">Contact Us</a>
            <a href="/my-orders">Track Order</a>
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
              <a href="https://play.google.com/store" target="_blank" rel="noreferrer">
                <img src="/images/auth/Group (2).png" alt="Google Play" />
              </a>

              <a href="https://www.apple.com/app-store/" target="_blank" rel="noreferrer">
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

      <style jsx>{`
        * {
          box-sizing: border-box;
        }

        .wishlist-page {
          width: 100%;
          background: #fff;
          color: #3c3c3c;
          font-family: Arial, sans-serif;
        }

        /* HEADER */
        .wishlist-header {
          min-height: 84px;
          padding: 0 7%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid #eee;
          gap: 25px;
        }

        .wishlist-logo img {
          width: 115px;
          height: 55px;
          object-fit: contain;
        }

        .wishlist-nav {
          display: flex;
          gap: 32px;
        }

        .wishlist-nav a {
          color: #555;
          text-decoration: none;
          font-size: 16px;
        }

        .wishlist-search {
          width: 210px;
          height: 36px;
          display: flex;
          align-items: center;
          gap: 10px;
          background: #f5f5f5;
          padding: 0 12px;
          border-radius: 8px;
        }

        .wishlist-search input {
          width: 100%;
          border: none;
          outline: none;
          background: transparent;
        }

        .wishlist-header-icons {
          display: flex;
          gap: 10px;
        }

        .wishlist-header-icons a {
          width: 42px;
          height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f5f5f5;
          border-radius: 8px;
          color: #555;
          text-decoration: none;
        }

        .wishlist-header-icons svg {
          width: 19px;
          height: 19px;
          fill: none;
          stroke: #777;
          stroke-width: 1.5;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .wishlist-header-icons .account-icon {
          background: #9135ef;
        }

        .wishlist-header-icons .account-icon svg {
          stroke: #fff;
        }

        /* BREADCRUMB */
        .wishlist-breadcrumb {
          display: flex;
          gap: 12px;
          align-items: center;
          padding: 20px 7%;
          font-size: 13px;
          color: #555;
        }

        .wishlist-breadcrumb a {
          text-decoration: none;
          color: #777;
        }

        /* MAIN CONTENT */
        .wishlist-container {
          max-width: 1260px;
          min-height: 680px;
          margin: auto;
          padding: 15px 20px 65px;
          display: grid;
          grid-template-columns: 235px 1fr;
          gap: 35px;
        }

        .wishlist-sidebar h2 {
          font-size: 22px;
          margin: 0 0 12px;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .wishlist-sidebar h2 span {
          width: 5px;
          height: 22px;
          border-radius: 5px;
          background: #9135ef;
        }

        .wishlist-sidebar > p {
          color: #888;
          font-size: 12px;
          margin-bottom: 30px;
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
          gap: 15px;
          padding: 0 13px;
          text-decoration: none;
          color: #777;
          font-size: 15px;
        }

        .account-menu a svg {
          width: 17px;
          height: 17px;
          fill: none;
          stroke: #777;
          stroke-width: 1.5;
          stroke-linecap: round;
          stroke-linejoin: round;
          flex-shrink: 0;
        }

        .account-menu a.active {
          background: #f5f5f5;
          border-left: 2px solid #333;
          color: #555;
        }

        .wishlist-content h1 {
          font-size: 23px;
          margin: 0 0 20px;
        }

        .wishlist-product {
          min-height: 132px;
          display: grid;
          grid-template-columns: 25px 86px minmax(180px, 1fr) 95px 112px;
          gap: 20px;
          align-items: center;
          border-bottom: 1px solid #eee;
          padding: 15px 0;
        }

        .remove-product {
          border: none;
          background: transparent;
          font-size: 26px;
          font-weight: 300;
          color: #444;
          cursor: pointer;
        }

        .wishlist-product-image {
          width: 86px;
          height: 86px;
          object-fit: cover;
          border-radius: 3px;
        }

        .wishlist-product-info h3 {
          font-size: 15px;
          margin: 0 0 12px;
        }

        .wishlist-product-info p {
          font-size: 15px;
          color: #777;
          margin: 0 0 9px;
        }

        .wishlist-product-info strong {
          color: #444;
        }

        .wishlist-price {
          font-size: 16px;
          font-weight: bold;
          color: #777;
          white-space: nowrap;
        }

        .add-cart-button {
          height: 39px;
          width: 112px;
          border: none;
          border-radius: 7px;
          color: white;
          background: #9135ef;
          cursor: pointer;
          font-size: 13px;
          white-space: nowrap;
        }

        .add-cart-button:hover {
          background: #7621d0;
        }

        .empty-wishlist {
          text-align: center;
          padding: 80px 15px;
        }

        .empty-wishlist a {
          display: inline-block;
          margin-top: 15px;
          background: #9135ef;
          color: white;
          padding: 12px 25px;
          text-decoration: none;
          border-radius: 6px;
        }

        /* WISHLIST FOOTER */
        .wishlist-footer {
          width: 100%;
          display: block;
          background: #3c4141 !important;
          color: #fff !important;
          padding: 55px 7% 27px;
          margin: 0;
        }

        .wishlist-footer * {
          box-sizing: border-box;
        }

        .wishlist-footer .footer-main {
          max-width: 1100px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1fr 1.2fr 2.2fr;
          gap: 35px;
        }

        .wishlist-footer .footer-column {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 16px;
        }

        .wishlist-footer .footer-column h3 {
          color: #fff;
          font-size: 20px;
          margin: 0 0 8px;
        }

        .wishlist-footer .footer-column a {
          color: #d9d9d9;
          text-decoration: none;
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        .wishlist-footer .footer-column a:hover {
          color: #fff;
        }

        .wishlist-footer .social-icons {
          display: flex;
          gap: 9px;
          margin-top: 25px;
        }

        .wishlist-footer .social-icons a {
          width: 30px;
          height: 30px;
          border-radius: 8px;
          background: #fff;
          display: flex;
          justify-content: center;
          align-items: center;
          overflow: hidden;
        }

        .wishlist-footer .social-icons img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .wishlist-footer .footer-location {
          gap: 14px;
        }

        .wishlist-footer .footer-location .download-title {
          margin-top: 25px;
          margin-bottom: 5px;
        }

        .wishlist-footer .app-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 15px;
          align-items: center;
        }

        .wishlist-footer .app-buttons a {
          display: inline-block;
        }

        .wishlist-footer .app-buttons img {
          display: block;
          max-width: 145px;
          height: auto;
          object-fit: contain;
        }

        /* POPULAR CATEGORIES */
        .wishlist-footer .popular-categories {
          max-width: 1100px;
          margin: 35px auto 0;
          border-top: 1px solid #647070;
          border-bottom: 1px solid #647070;
        }

        .wishlist-footer .popular-categories summary {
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

        .wishlist-footer .popular-categories summary::-webkit-details-marker {
          display: none;
        }

        .wishlist-footer .popular-categories summary img {
          width: 18px;
          height: 18px;
          object-fit: contain;
        }

        .wishlist-footer .popular-links {
          display: flex;
          flex-wrap: wrap;
          gap: 25px;
          padding: 0 10px 20px;
        }

        .wishlist-footer .popular-links a {
          color: #fff;
          text-decoration: none;
          font-size: 13px;
        }

        .wishlist-footer .popular-links a:hover {
          text-decoration: underline;
        }

        /* COPYRIGHT */
        .wishlist-footer .footer-copyright {
          color: #fff;
          text-align: center;
          font-size: 12px;
          font-weight: bold;
          margin: 35px 0 0;
        }

        /* RESPONSIVE */
        @media (max-width: 850px) {
          .wishlist-header {
            padding: 10px 4%;
            height: auto;
            flex-wrap: wrap;
          }

          .wishlist-nav {
            order: 3;
            width: 100%;
            justify-content: center;
            gap: 18px;
          }

          .wishlist-search {
            display: none;
          }

          .wishlist-container {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .wishlist-sidebar {
            border-bottom: 1px solid #eee;
            padding-bottom: 20px;
          }

          .account-menu {
            flex-direction: row;
            flex-wrap: wrap;
          }

          .wishlist-product {
            grid-template-columns: 20px 70px minmax(100px, 1fr) 75px;
            gap: 10px;
          }

          .wishlist-product-image {
            width: 70px;
            height: 75px;
          }

          .add-cart-button {
            grid-column: 3 / 5;
            width: 130px;
            margin-bottom: 8px;
          }

          .wishlist-footer .footer-main {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 480px) {
          .wishlist-product {
            grid-template-columns: 18px 65px 1fr;
          }

          .wishlist-price {
            grid-column: 3;
          }

          .add-cart-button {
            grid-column: 3;
          }

          .wishlist-footer {
            padding: 35px 5% 20px;
          }

          .wishlist-footer .footer-main {
            grid-template-columns: 1fr 1fr;
            gap: 30px 15px;
          }

          .wishlist-footer .footer-location {
            grid-column: 1 / -1;
          }

          .wishlist-footer .app-buttons img {
            max-width: 125px;
          }
        }

        @media (max-width: 350px) {
          .wishlist-footer .footer-main {
            grid-template-columns: 1fr;
          }

          .wishlist-footer .footer-location {
            grid-column: auto;
          }
        }
      `}</style>

    </main>
  );
}

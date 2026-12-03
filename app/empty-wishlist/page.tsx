
"use client";

import Link from "next/link";

const recentProducts = [
  {
    name: "White T-Shirt",
    brand: "Priya's Brand",
    price: "$13.00",
    image: "/images/auth/Rectangle 25.png",
  },
  {
    name: "Dark Green Sweatshirt",
    brand: "Roboto's Brand",
    price: "$127.00",
    image: "/images/auth/Rectangle 25 (1).png",
  },
  {
    name: "Lavender Sweatshirt",
    brand: "Jhanvi's Brand",
    price: "$133.00",
    image: "/images/auth/Rectangle 25 (2).png",
  },
  {
    name: "Urban Jacket",
    brand: "Sagar's Brand",
    price: "$79.00",
    image: "/images/auth/Rectangle 25 (3).png",
  },
];

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h2l2.5 13h12L21 7H5" />
      <circle cx="9" cy="20" r="1" />
      <circle cx="18" cy="20" r="1" />
    </svg>
  );
}

function OrdersIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="6" width="14" height="15" rx="2" />
      <path d="M9 6V4a3 3 0 0 1 6 0v2M9 12h6M9 16h4" />
    </svg>
  );
}

function SignOutIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 17l5-5-5-5M15 12H3M13 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
    </svg>
  );
}

export default function EmptyWishlistPage() {
  return (
    <main className="empty-wishlist-page">

      {/* HEADER */}
      <header className="ew-header">
        <div className="ew-header-inner">

          <Link href="/" className="ew-logo">
            <img src="/images/auth/Logo.png" alt="Euphoria" />
          </Link>

          <nav className="ew-nav">
            <Link href="/">Shop</Link>
            <Link href="/products">Men</Link>
            <Link href="/products">Women</Link>
            <Link href="/products">Combos</Link>
            <Link href="/products">Joggers</Link>
          </nav>

          <div className="ew-search">
            <span>⌕</span>
            <input placeholder="Search" />
          </div>

          <div className="ew-header-icons">
            <Link href="/wishlist" className="ew-icon-button">
              <HeartIcon />
            </Link>

            <Link href="/my-info" className="ew-icon-button active">
              <UserIcon />
            </Link>

            <Link href="/cart" className="ew-icon-button">
              <CartIcon />
            </Link>
          </div>

        </div>
      </header>

      {/* BREADCRUMB */}
      <div className="ew-breadcrumb">
        <Link href="/">Home</Link>
        <span>›</span>
        <Link href="/my-info">My Account</Link>
        <span>›</span>
        <span>Wishlist</span>
      </div>

      {/* MAIN CONTENT */}
      <section className="ew-account-layout">

        {/* SIDEBAR */}
        <aside className="ew-sidebar">

          <h2>Hello Jhanvi</h2>
          <p className="ew-welcome">Welcome to your Account</p>

          <div className="ew-sidebar-menu">

            <Link href="/my-orders" className="ew-menu-item">
              <OrdersIcon />
              <span>My orders</span>
            </Link>

            <Link href="/empty-wishlist" className="ew-menu-item selected">
              <HeartIcon />
              <span>Wishlist</span>
            </Link>

            <Link href="/my-info" className="ew-menu-item">
              <UserIcon />
              <span>My info</span>
            </Link>

            <Link href="/login" className="ew-menu-item">
              <SignOutIcon />
              <span>Sign out</span>
            </Link>

          </div>
        </aside>

        {/* EMPTY WISHLIST */}
        <div className="ew-empty-content">

          <div className="ew-empty-card">

            <div className="ew-green-circle">
              <HeartIcon />
            </div>

            <h1>Your wishlist is empty.</h1>

            <p>
              You don't have any products in the wishlist yet.
              You will find a lot of interesting products on our Shop page.
            </p>

            <Link href="/products" className="ew-shopping-button">
              Continue Shopping
            </Link>

          </div>
        </div>

      </section>

      {/* RECENTLY VIEWED */}
      <section className="ew-recent-section">

        <h2>Recently Viewed</h2>

        <div className="ew-products-grid">

          {recentProducts.map((product, index) => (
            <div className="ew-product-card" key={index}>

              <div className="ew-product-image">
                <img src={product.image} alt={product.name} />

                <button aria-label="Add to wishlist">
                  <HeartIcon />
                </button>
              </div>

              <div className="ew-product-info">
                <div>
                  <h3>{product.name}</h3>
                  <p>{product.brand}</p>
                </div>

                <span className="ew-product-price">
                  {product.price}
                </span>
              </div>

            </div>
          ))}

        </div>
      </section>

      {/* FOOTER */}
      <footer className="orders-footer">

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

      <style jsx global>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: Arial, Helvetica, sans-serif;
          color: #3c4242;
        }

        .empty-wishlist-page {
          width: 100%;
          background: #fff;
          overflow: hidden;
        }

        .empty-wishlist-page a {
          text-decoration: none !important;
        }

        /* HEADER */
        .ew-header {
          height: 84px;
          border-bottom: 1px solid #e5e5e5;
          width: 100%;
        }

        .ew-header-inner {
          max-width: 1280px;
          height: 100%;
          margin: auto;
          padding: 0 30px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 35px;
        }

        .ew-logo img {
          width: 115px;
          height: auto;
          display: block;
          object-fit: contain;
        }

        .ew-nav {
          display: flex;
          align-items: center;
          gap: 35px;
          white-space: nowrap;
        }

        .ew-nav a {
          color: #626262;
          font-size: 16px;
        }

        .ew-nav a:hover {
          color: #8a33fd;
        }

        .ew-search {
          width: 220px;
          height: 42px;
          background: #f6f6f6;
          border-radius: 8px;
          display: flex;
          align-items: center;
          padding: 0 14px;
          gap: 10px;
        }

        .ew-search span {
          font-size: 23px;
          color: #777;
        }

        .ew-search input {
          width: 100%;
          border: none;
          outline: none;
          background: transparent;
          font-size: 13px;
        }

        .ew-header-icons {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .ew-icon-button {
          width: 42px;
          height: 42px;
          background: #f6f6f6;
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #777;
        }

        .ew-icon-button svg {
          width: 19px;
          height: 19px;
        }

        .ew-icon-button.active {
          background: #8a33fd;
          color: white;
        }

        /* BREADCRUMB */
        .ew-breadcrumb {
          max-width: 1280px;
          margin: 25px auto 0;
          padding: 0 30px;
          display: flex;
          align-items: center;
          gap: 13px;
          font-size: 13px;
          color: #777;
        }

        .ew-breadcrumb a {
          color: #777;
        }

        /* ACCOUNT LAYOUT */
        .ew-account-layout {
          max-width: 1280px;
          margin: 38px auto 0;
          padding: 0 30px;
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 55px;
          min-height: 400px;
        }

        .ew-sidebar h2 {
          font-size: 23px;
          margin: 0;
          padding-left: 16px;
          border-left: 5px solid #8a33fd;
          line-height: 26px;
        }

        .ew-welcome {
          font-size: 13px;
          color: #807d7e;
          margin: 14px 0 30px;
        }

        .ew-sidebar-menu {
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .ew-menu-item {
          height: 42px;
          padding: 0 15px;
          display: flex;
          align-items: center;
          gap: 13px;
          color: #777 !important;
          font-size: 14px;
          border-left: 2px solid transparent;
        }

        .ew-menu-item svg {
          width: 17px;
          height: 17px;
        }

        .ew-menu-item.selected {
          background: #f6f6f6;
          border-left-color: #3c4242;
          border-radius: 0 6px 6px 0;
        }

        /* EMPTY WISHLIST */
        .ew-empty-content {
          width: 100%;
        }

        .ew-empty-card {
          width: 100%;
          min-height: 385px;
          border: 1px solid #eeeeee;
          box-shadow: 0 1px 4px rgba(0,0,0,.04);
          border-radius: 3px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          padding: 40px 25px;
          text-align: center;
        }

        .ew-green-circle {
          width: 118px;
          height: 118px;
          border-radius: 50%;
          background: #edf9f2;
          display: flex;
          justify-content: center;
          align-items: center;
          color: #2eaa59;
          margin-bottom: 35px;
        }

        .ew-green-circle svg {
          width: 48px;
          height: 48px;
          stroke-width: 2.2;
        }

        .ew-empty-card h1 {
          font-size: 24px;
          margin: 0 0 10px;
          font-weight: 700;
        }

        .ew-empty-card p {
          max-width: 450px;
          font-size: 12px;
          color: #807d7e;
          line-height: 19px;
          margin: 0 0 26px;
        }

        .ew-shopping-button {
          background: #8a33fd;
          color: white !important;
          padding: 13px 35px;
          border-radius: 6px;
          font-size: 13px;
          font-weight: 600;
          min-width: 170px;
        }

        .ew-shopping-button:hover {
          background: #7025d8;
        }

        /* RECENTLY VIEWED */
        .ew-recent-section {
          max-width: 1280px;
          margin: 65px auto 75px;
          padding: 0 30px;
        }

        .ew-recent-section > h2 {
          font-size: 21px;
          padding-left: 17px;
          border-left: 5px solid #8a33fd;
          margin: 0 0 24px;
        }

        .ew-products-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 25px;
        }

        .ew-product-image {
          position: relative;
          height: 285px;
          overflow: hidden;
          border-radius: 9px;
          background: #f5f5f5;
        }

        .ew-product-image > img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .ew-product-image button {
          position: absolute;
          top: 13px;
          right: 13px;
          width: 30px;
          height: 30px;
          border: none;
          border-radius: 50%;
          background: white;
          color: #777;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .ew-product-image button svg {
          width: 16px;
          height: 16px;
        }

        .ew-product-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          margin-top: 13px;
        }

        .ew-product-info h3 {
          font-size: 12px;
          margin: 0 0 5px;
          font-weight: 600;
        }

        .ew-product-info p {
          font-size: 11px;
          color: #807d7e;
          margin: 0;
        }

        .ew-product-price {
          background: #f6f6f6;
          padding: 8px 12px;
          border-radius: 6px;
          font-size: 11px;
          white-space: nowrap;
        }

        /* COMPLETE DARK FOOTER */
        .orders-footer {
          width: 100%;
          background: #3c4141 !important;
          color: #ffffff !important;
          padding: 65px 45px 30px;
          display: block;
          margin: 0;
        }

        .orders-footer * {
          box-sizing: border-box;
        }

        .orders-footer .footer-main {
          max-width: 1250px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr 1.2fr 2fr;
          gap: 45px;
        }

        .orders-footer .footer-column {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 17px;
        }

        .orders-footer .footer-column h3 {
          color: #ffffff !important;
          font-size: 20px;
          font-weight: 600;
          margin: 0 0 10px;
        }

        .orders-footer .footer-column > a {
          color: #ffffff !important;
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
          margin-top: 25px;
        }

        .orders-footer .social-icons a {
          width: 30px;
          height: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #ffffff;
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
          color: #ffffff;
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
          color: #ffffff !important;
          font-size: 13px;
          text-decoration: none;
        }

        .orders-footer .footer-copyright {
          max-width: 1250px;
          margin: 35px auto 0;
          padding-top: 5px;
          color: #ffffff !important;
          text-align: center;
          font-size: 12px;
          font-weight: 600;
        }

        /* TABLET */
        @media (max-width: 900px) {
          .ew-header-inner {
            gap: 15px;
          }

          .ew-nav {
            gap: 14px;
          }

          .ew-search {
            width: 150px;
          }

          .ew-account-layout {
            grid-template-columns: 210px 1fr;
            gap: 25px;
          }

          .ew-products-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .orders-footer .footer-main {
            grid-template-columns: repeat(2, 1fr);
            gap: 40px;
          }
        }

        /* MOBILE */
        @media (max-width: 600px) {
          .ew-header {
            height: auto;
          }

          .ew-header-inner {
            flex-wrap: wrap;
            padding: 15px;
          }

          .ew-logo img {
            width: 95px;
          }

          .ew-nav {
            order: 3;
            width: 100%;
            justify-content: space-between;
            gap: 8px;
          }

          .ew-nav a {
            font-size: 12px;
          }

          .ew-search {
            width: 130px;
          }

          .ew-icon-button {
            width: 34px;
            height: 34px;
          }

          .ew-breadcrumb {
            padding: 0 18px;
          }

          .ew-account-layout {
            display: flex;
            flex-direction: column;
            padding: 0 18px;
            gap: 30px;
          }

          .ew-sidebar-menu {
            display: grid;
            grid-template-columns: 1fr 1fr;
          }

          .ew-empty-card {
            min-height: 350px;
          }

          .ew-empty-card h1 {
            font-size: 21px;
          }

          .ew-recent-section {
            padding: 0 18px;
          }

          .ew-products-grid {
            gap: 15px;
          }

          .ew-product-image {
            height: 200px;
          }

          .ew-product-info {
            align-items: flex-start;
            flex-direction: column;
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
            line-height: 1.6;
          }
        }
      `}</style>

    </main>
  );
}


"use client"
import Link from "next/link";

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="none">
      <path d="M20.8 8.7c0 4.2-8.8 10.2-8.8 10.2S3.2 12.9 3.2 8.7a4.5 4.5 0 0 1 8.8-1.1 4.5 4.5 0 0 1 8.8 1.1Z"
        stroke="currentColor" strokeWidth="1.6"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="none">
      <circle cx="12" cy="8" r="3.5"
        stroke="currentColor" strokeWidth="1.5" />
      <path d="M5 20c0-3.7 3-6 7-6s7 2.3 7 6"
        stroke="currentColor" strokeWidth="1.5"
        strokeLinecap="round" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="none">
      <path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.5L21 8H6"
        stroke="currentColor" strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="10" cy="20" r="1.2" fill="currentColor" />
      <circle cx="18" cy="20" r="1.2" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
      <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.3V13h2.8v8z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="5"
        stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4"
        stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.5" cy="6.8" r="1" fill="currentColor" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
      <path d="M22 5.9a8 8 0 0 1-2.4.7 4.2 4.2 0 0 0 1.8-2.3 8.2 8.2 0 0 1-2.7 1 4.2 4.2 0 0 0-7.2 3.8 11.9 11.9 0 0 1-8.6-4.4 4.2 4.2 0 0 0 1.3 5.6 4 4 0 0 1-1.9-.5v.1a4.2 4.2 0 0 0 3.4 4.1 4.3 4.3 0 0 1-1.9.1 4.2 4.2 0 0 0 3.9 2.9A8.4 8.4 0 0 1 2.5 19a11.8 11.8 0 0 0 18.2-10c0-.2 0-.4-.1-.5A8.5 8.5 0 0 0 22 5.9Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
      <path d="M5.2 8.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM3.5 10h3.4v10H3.5zm5.5 0h3.3v1.4h.1a3.6 3.6 0 0 1 3.2-1.7c3.4 0 4 2.2 4 5V20h-3.5v-4.7c0-1.1 0-2.6-1.6-2.6s-1.9 1.2-1.9 2.5V20H9z" />
    </svg>
  );
}

export default function NotFound() {
  return (
    <main className="error-page">

      {/* HEADER */}
      <header className="error-header">

        <Link href="/" className="error-logo">
          <img src="/images/auth/Logo.png" alt="Euphoria" />
        </Link>

        <nav className="error-nav">
          <Link href="/">Shop</Link>
          <Link href="/products">Men</Link>
          <Link href="/products">Women</Link>
          <Link href="/products">Combos</Link>
          <Link href="/products">Joggers</Link>
        </nav>

        <div className="error-search">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none">
            <circle cx="10.8" cy="10.8" r="6.5"
              stroke="currentColor" strokeWidth="1.7" />
            <path d="m16 16 4 4" stroke="currentColor"
              strokeWidth="1.7" strokeLinecap="round" />
          </svg>
          <input placeholder="Search" />
        </div>

        <div className="error-header-icons">
          <Link href="/wishlist" aria-label="Wishlist">
            <HeartIcon />
          </Link>

          <Link href="/my-account" className="error-user" aria-label="Account">
            <UserIcon />
          </Link>

          <Link href="/cart" aria-label="Cart">
            <CartIcon />
          </Link>
        </div>

      </header>

      {/* ERROR CONTENT */}
      <section className="error-content">

        <div className="error-illustration">

          <div className="error-photo">
            <img
              src="/images/auth/Rectangle 13.png"
              alt="Fashion model"
            />
          </div>

          <div className="error-number">
            <span>4</span>
            <span className="zero">0</span>
            <span className="last-four">4</span>
          </div>

        </div>

        <h1>Oops! Page not found</h1>

        <p>
          The page you are looking for might have been removed or
          <br className="desktop-break" />
          temporarily unavailable.
        </p>

        <Link href="/" className="back-home-button">
          Back to HomePage
        </Link>

      </section>

      {/* FOOTER */}
      <footer className="error-footer">

        <div className="error-footer-main">

          {/* NEED HELP */}
          <div className="error-footer-column">

            <h2>Need Help</h2>

            <Link href="/contact-details">Contact Us</Link>
            <Link href="/track-order">Track Order</Link>
            <Link href="/returns">Returns &amp; Refunds</Link>
            <Link href="/faq">FAQ’s</Link>
            <Link href="/career">Career</Link>

            <div className="error-socials">
              <a href="#" aria-label="Facebook"><FacebookIcon /></a>
              <a href="#" aria-label="Instagram"><InstagramIcon /></a>
              <a href="#" aria-label="Twitter"><TwitterIcon /></a>
              <a href="#" aria-label="LinkedIn"><LinkedinIcon /></a>
            </div>

          </div>

          {/* COMPANY */}
          <div className="error-footer-column">

            <h2>Company</h2>

            <Link href="/about">About Us</Link>
            <Link href="/blog">euphoria Blog</Link>
            <Link href="#">euphoriastan</Link>
            <Link href="#">Collaboration</Link>
            <Link href="#">Media</Link>

          </div>

          {/* MORE INFO */}
          <div className="error-footer-column">

            <h2>More Info</h2>

            <Link href="/contact-details">Term and Conditions</Link>
            <Link href="/contact-details">Privacy Policy</Link>
            <Link href="/contact-details">Shipping Policy</Link>
            <Link href="/products">Sitemap</Link>

          </div>

          {/* LOCATION */}
          <div className="error-footer-column error-location">

            <h2>Location</h2>

            <a href="mailto:support@euphoria.in">
              support@euphoria.in
            </a>

            <p>
              Eklingpura Chouraha, Ahmedabad Main Road
              (NH 8- Near Mahadev Hotel) Udaipur,
              India- 313002
            </p>

            <h2 className="error-download-title">
              Download The App
            </h2>

            <div className="error-apps">

              <div className="google-play">
                <span className="play-triangle">▶</span>
                <span>
                  <small>android app on</small>
                  Google Play
                </span>
              </div>

              <div className="app-store">
                <span className="phone-icon">▯</span>
                <span>
                  <small>Available on the</small>
                  App Store
                </span>
              </div>

            </div>

          </div>

        </div>

        {/* POPULAR CATEGORIES */}
        <div className="error-popular">

          <details>
            <summary>
              Popular Categories
              <span className="category-chevron"></span>
            </summary>

            <div className="error-category-links">
              <Link href="/products">Men</Link>
              <Link href="/products">Women</Link>
              <Link href="/products">Kids</Link>
              <Link href="/products">Joggers</Link>
              <Link href="/products">T-Shirts</Link>
              <Link href="/products">Summer Collection</Link>
            </div>

          </details>

        </div>

        <p className="error-copyright">
          Copyright © 2023 Euphoria Folks Pvt Ltd. All rights reserved.
        </p>

      </footer>

      <style jsx>{`

        * {
          box-sizing: border-box;
        }

        .error-page {
          width: 100%;
          background: #fff;
          color: #333;
          font-family: Arial, sans-serif;
        }

        /* HEADER */

        .error-header {
          height: 91px;
          width: 100%;
          padding: 0 7%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
          border-bottom: 1px solid #dedede;
        }

        .error-logo img {
          width: 105px;
          height: 55px;
          object-fit: contain;
        }

        .error-nav {
          display: flex;
          align-items: center;
          gap: 36px;
        }

        .error-nav a {
          color: #777;
          text-decoration: none;
          font-size: 16px;
        }

        .error-search {
          width: 225px;
          height: 37px;
          padding: 0 13px;
          display: flex;
          align-items: center;
          gap: 10px;
          border-radius: 7px;
          background: #f5f5f5;
          color: #777;
        }

        .error-search input {
          width: 100%;
          outline: none;
          border: none;
          background: transparent;
          font-size: 12px;
        }

        .error-header-icons {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .error-header-icons a {
          width: 38px;
          height: 37px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #777;
          background: #f5f5f5;
          border-radius: 7px;
          text-decoration: none;
        }

        .error-header-icons .error-user {
          background: #9135ef;
          color: #fff;
        }

        .error-header-icons a:hover {
          color: #9135ef;
        }

        .error-header-icons .error-user:hover {
          color: #fff;
        }

        /* ERROR SECTION */

        .error-content {
          min-height: 540px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          padding: 68px 20px 70px;
          text-align: center;
        }

        .error-illustration {
          position: relative;
          width: 340px;
          height: 235px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 5px;
        }

        .error-photo {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 153px;
          height: 216px;
          overflow: hidden;
          border-radius: 2px 2px 65px 65px;
        }

        .error-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
        }

        .error-number {
          position: absolute;
          top: 37px;
          left: 0;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0;
          font-size: 165px;
          font-weight: 900;
          line-height: 1;
          letter-spacing: -12px;
          color: #292e2e;
        }

        .error-number .zero {
          color: white;
          position: relative;
          z-index: 2;
        }

        .error-number .last-four {
          transform: rotate(27deg);
          margin-left: -5px;
        }

        .error-content h1 {
          font-size: 29px;
          color: #080808;
          font-weight: 700;
          margin: 0 0 10px;
        }

        .error-content > p {
          font-size: 13px;
          color: #858585;
          line-height: 1.5;
          margin: 0 0 32px;
        }

        .back-home-button {
          width: 206px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 7px;
          background: #9135ef;
          color: white;
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          transition: background .2s ease;
        }

        .back-home-button:hover {
          background: #7620d4;
        }

        /* FOOTER */

        .error-footer {
          width: 100%;
          background: #3c4141;
          color: white;
          padding: 65px 7% 27px;
        }

        .error-footer-main {
          max-width: 1120px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr 1.15fr 2.1fr;
          gap: 35px;
        }

        .error-footer-column {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 19px;
        }

        .error-footer-column h2 {
          font-size: 21px;
          font-weight: 700;
          margin: 0 0 12px;
          white-space: nowrap;
        }

        .error-footer-column > a {
          color: #fff;
          text-decoration: none;
          font-size: 13px;
          line-height: 1.5;
        }

        .error-footer-column > p {
          color: white;
          font-size: 13px;
          line-height: 1.8;
          margin: -3px 0 0;
        }

        .error-socials {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-top: 50px;
        }

        .error-socials a {
          width: 32px;
          height: 32px;
          background: white;
          color: #3c4141;
          display: flex;
          justify-content: center;
          align-items: center;
          border-radius: 9px;
          text-decoration: none;
        }

        .error-location {
          gap: 19px;
        }

        .error-location .error-download-title {
          margin: 48px 0 12px;
        }

        .error-apps {
          display: flex;
          align-items: center;
          gap: 28px;
        }

        .google-play,
        .app-store {
          display: flex;
          align-items: center;
          gap: 10px;
          color: white;
          font-size: 13px;
          white-space: nowrap;
        }

        .google-play small,
        .app-store small {
          display: block;
          font-size: 8px;
          margin-bottom: 3px;
        }

        .play-triangle {
          color: #6bc7d0;
          font-size: 27px;
        }

        .phone-icon {
          font-size: 30px;
        }

        /* POPULAR CATEGORIES */

        .error-popular {
          max-width: 1120px;
          margin: 40px auto 0;
          border-top: 1px solid #687070;
          border-bottom: 1px solid #687070;
        }

        .error-popular summary {
          min-height: 70px;
          padding: 20px 10px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
          list-style: none;
          font-size: 21px;
          font-weight: 700;
        }

        .error-popular summary::-webkit-details-marker {
          display: none;
        }

        .category-chevron {
          width: 12px;
          height: 12px;
          border-right: 2px solid white;
          border-bottom: 2px solid white;
          transform: rotate(45deg);
          margin-right: 8px;
          margin-top: -6px;
          transition: transform .2s;
        }

        .error-popular details[open] .category-chevron {
          transform: rotate(225deg);
          margin-top: 7px;
        }

        .error-category-links {
          display: flex;
          flex-wrap: wrap;
          gap: 25px;
          padding: 0 10px 20px;
        }

        .error-category-links a {
          color: white;
          font-size: 13px;
          text-decoration: none;
        }

        .error-copyright {
          text-align: center;
          font-size: 13px;
          font-weight: 700;
          margin: 40px 0 0;
        }

        /* TABLET */

        @media (max-width: 950px) {

          .error-header {
            padding: 0 4%;
            gap: 15px;
          }

          .error-nav {
            gap: 17px;
          }

          .error-nav a {
            font-size: 13px;
          }

          .error-search {
            width: 150px;
          }

          .error-footer-main {
            grid-template-columns: repeat(2, 1fr);
            gap: 40px;
          }

        }

        /* MOBILE */

        @media (max-width: 600px) {

          .error-header {
            height: auto;
            min-height: 75px;
            padding: 10px 4%;
            flex-wrap: wrap;
          }

          .error-logo img {
            width: 85px;
          }

          .error-nav {
            order: 3;
            width: 100%;
            justify-content: space-between;
            padding: 10px 0;
          }

          .error-nav a {
            font-size: 12px;
          }

          .error-search {
            display: none;
          }

          .error-header-icons {
            gap: 6px;
          }

          .error-header-icons a {
            width: 33px;
            height: 33px;
          }

          .error-content {
            min-height: 480px;
            padding: 55px 15px 60px;
          }

          .error-illustration {
            transform: scale(.82);
            margin-top: -10px;
            margin-bottom: -15px;
          }

          .error-content h1 {
            font-size: 23px;
          }

          .error-content > p {
            font-size: 12px;
          }

          .error-footer {
            padding: 45px 6% 25px;
          }

          .error-footer-main {
            grid-template-columns: 1fr 1fr;
            gap: 35px 15px;
          }

          .error-footer-column h2 {
            font-size: 17px;
          }

          .error-footer-column > a,
          .error-footer-column > p {
            font-size: 11px;
          }

          .error-location {
            grid-column: 1 / -1;
          }

          .error-location .error-download-title {
            margin-top: 20px;
          }

          .error-popular summary {
            font-size: 17px;
          }

          .error-copyright {
            font-size: 10px;
            line-height: 1.6;
          }

        }

      `}</style>

    </main>
  );
}

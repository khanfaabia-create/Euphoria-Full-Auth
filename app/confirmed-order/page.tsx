"use client";

import { useState } from "react";

export default function OrderConfirmedPage() {
  const [showConfirmation, setShowConfirmation] = useState(true);

  return (
    <main className="confirmed-page">

      {/* HEADER */}
      <header className="confirmed-header">
        <a href="/" className="confirmed-logo">
          <img src="/images/auth/Logo.png" alt="Euphoria" />
        </a>

        <nav className="confirmed-nav">
          <a href="/products">Shop</a>
          <a href="/products">Men</a>
          <a href="/products">Women</a>
          <a href="/products">Combos</a>
          <a href="/products">Joggers</a>
        </nav>

        <div className="confirmed-icons">
          <a href="/wishlist" title="Wishlist">
            <img src="/images/auth/Component 1.png" alt="Wishlist" />
          </a>
          <a href="/login" title="Account">
            <img src="/images/auth/Component 2.png" alt="Account" />
          </a>
          <a href="/cart" title="Cart">
            <img src="/images/auth/Component 3.png" alt="Cart" />
          </a>
        </div>
      </header>

      {/* ORDER CONFIRMATION */}
      <section className="confirmed-main">
        {showConfirmation && (
          <div className="confirmed-content">

            {/* LEFT ILLUSTRATION */}
            <div className="confirmed-illustration">
              <svg
                viewBox="0 0 310 410"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Woman holding a phone"
              >
                <path d="M65 110 C55 38 117 8 166 36 C210 63 207 133 201 188 L190 226 L77 216 Z" fill="#3C4242" />
                <path d="M81 94 C81 52 119 32 154 45 C190 58 197 105 185 148 C177 178 151 192 119 177 C91 163 79 128 81 94Z" fill="white" stroke="#3C4242" strokeWidth="2.5" />
                <path d="M75 108 C65 61 87 27 125 23 C88 45 94 89 105 120 L92 165 C70 161 58 132 75 108Z" fill="#3C4242" />
                <path d="M82 103 C62 89 57 121 82 135" fill="white" stroke="#3C4242" strokeWidth="2" />
                <circle cx="119" cy="102" r="17" fill="none" stroke="#3C4242" strokeWidth="2.5" />
                <circle cx="163" cy="102" r="17" fill="none" stroke="#3C4242" strokeWidth="2.5" />
                <path d="M136 101 L146 101" stroke="#3C4242" strokeWidth="2.5" />
                <path d="M110 103 L116 101 M157 101 L164 103" stroke="#3C4242" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M140 107 L143 120 L135 122" fill="none" stroke="#3C4242" strokeWidth="2" />
                <path d="M124 135 Q143 151 160 134" fill="none" stroke="#3C4242" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M111 164 L111 196 L159 202 L153 160Z" fill="white" stroke="#3C4242" strokeWidth="2" />
                <path d="M82 180 C52 187 37 212 34 260 L25 355 L204 355 L188 226 C183 192 168 181 154 178 C145 200 109 199 82 180Z" fill="#8A33FD" />
                <path d="M76 211 L112 243" stroke="#3C4242" strokeWidth="2" fill="none" />
                <path d="M169 210 Q191 250 177 294" stroke="#3C4242" strokeWidth="2" fill="none" />
                <path d="M40 351 L193 351 L207 405 L32 405Z" fill="#3C4242" />
                <path d="M50 231 C37 253 61 285 84 305 L139 351 C150 360 167 352 180 338 L221 279 L200 260 L153 311 L101 268 L75 221Z" fill="white" stroke="#3C4242" strokeWidth="2.5" />
                <path d="M166 325 C188 313 204 285 222 260 L246 225 C257 211 277 226 267 244 L234 300 C214 330 190 349 170 354Z" fill="white" stroke="#3C4242" strokeWidth="2.5" />
                <path d="M219 177 L272 174 L254 255 L202 254Z" fill="#3C4242" stroke="#3C4242" strokeWidth="2" />
                <path d="M218 229 C208 236 202 249 201 259 C194 272 183 273 181 260 C181 245 197 220 211 210Z" fill="white" stroke="#3C4242" strokeWidth="2" />
              </svg>
            </div>

            {/* CONFIRMATION CARD */}
            <div className="confirmed-card">
              <button
                className="confirmed-close"
                onClick={() => setShowConfirmation(false)}
                aria-label="Close"
              >
                ×
              </button>

              <div className="confirmed-check-area">
                <div className="confirmed-rays">
                  <span className="ray ray-one" />
                  <span className="ray ray-two" />
                  <span className="ray ray-three" />
                  <span className="ray ray-four" />
                  <span className="ray ray-five" />
                  <span className="ray ray-six" />
                </div>

                <div className="confirmed-check-circle">
                  <svg viewBox="0 0 80 80">
                    <path
                      d="M14 40 L31 57 L68 20"
                      fill="none"
                      stroke="#8A33FD"
                      strokeWidth="11"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              <h1>
                Your Order is
                <br />
                Confirmed
              </h1>

              <a href="/products" className="continue-shopping">
                Continue Shopping
              </a>
            </div>
          </div>
        )}

        {!showConfirmation && (
          <div className="confirmation-closed">
            <h2>Order Confirmation</h2>
            <button onClick={() => setShowConfirmation(true)}>
              Show Confirmation
            </button>
          </div>
        )}
      </section>

      {/* EUPHORIA FOOTER */}
      <footer className="confirmed-footer">
        <div className="confirmed-footer-inner">

          <div className="confirmed-footer-content">

            {/* NEED HELP */}
            <div className="confirmed-footer-column">
              <h3>Need Help</h3>
              <a href="/contact-details">Contact Us</a>
              <a href="/my-orders">Track Order</a>
              <a href="/contact-details">Returns &amp; Refunds</a>
              <a href="/contact-details">FAQ's</a>
              <a href="mailto:support@euphoria.in">Career</a>

              <div className="confirmed-social">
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
            <div className="confirmed-footer-column">
              <h3>Company</h3>
              <a href="/products">About Us</a>
              <a href="/products">euphoria Blog</a>
              <a href="/products">euphoriastan</a>
              <a href="/contact-details">Collaboration</a>
              <a href="/contact-details">Media</a>
            </div>

            {/* MORE INFO */}
            <div className="confirmed-footer-column">
              <h3>More Info</h3>
              <a href="/contact-details">Term and Conditions</a>
              <a href="/contact-details">Privacy Policy</a>
              <a href="/contact-details">Shipping Policy</a>
              <a href="/products">Sitemap</a>
            </div>

            {/* LOCATION */}
            <div className="confirmed-footer-column footer-location">
              <h3>Location</h3>

              <a href="mailto:support@euphoria.in">
                support@euphoria.in
              </a>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Eklingpura+Chouraha+Udaipur+India"
                target="_blank"
                rel="noreferrer"
              >
                Eklingpura Chouraha, Ahmedabad Main Road
                <br />
                (NH 8- Near Mahadev Hotel) Udaipur, India- 313002
              </a>

              <div className="confirmed-download">
                <h3>Download The App</h3>

                <div className="confirmed-apps">
                  <a href="https://play.google.com/store" target="_blank" rel="noreferrer">
                    <img src="/images/auth/Group (2).png" alt="Google Play" />
                  </a>
                  <a href="https://www.apple.com/app-store/" target="_blank" rel="noreferrer">
                    <img src="/images/auth/Group.png" alt="App Store" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <hr className="footer-divider" />

          {/* POPULAR CATEGORIES */}
          <details className="confirmed-popular">
            <summary>
              <span>Popular Categories</span>
              <span className="popular-arrow">
                <img src="/images/auth/Icon.png" alt="Expand Categories" />
              </span>
            </summary>

            <div className="confirmed-popular-links">
              <a href="/products?category=Men">Men</a>
              <a href="/products?category=Women">Women</a>
              <a href="/products?category=Kids">Kids</a>
              <a href="/products?category=Joggers">Joggers</a>
              <a href="/products">T-Shirts</a>
              <a href="/products">Summer Collection</a>
            </div>
          </details>

          <div className="confirmed-copyright">
            Copyright © 2023 Euphoria Folks Pvt Ltd. All rights reserved.
          </div>
        </div>
      </footer>

      {/* CSS */}
      <style jsx global>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: Arial, Helvetica, sans-serif;
          color: #3c4242;
        }

        .confirmed-page {
          width: 100%;
          min-height: 100vh;
          background: white;
        }

        /* HEADER */
        .confirmed-header {
          min-height: 88px;
          padding: 0 7%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
          border-bottom: 1px solid #dddddd;
          background: #fff;
        }

        .confirmed-logo img {
          width: 90px;
          display: block;
        }

        .confirmed-nav {
          display: flex;
          align-items: center;
          gap: 34px;
        }

        .confirmed-nav a {
          color: #3c4242;
          text-decoration: none;
          font-size: 16px;
          white-space: nowrap;
        }

        .confirmed-nav a:hover {
          color: #8a33fd;
        }

        .confirmed-icons {
          display: flex;
          gap: 10px;
          align-items: center;
          flex-shrink: 0;
        }

        .confirmed-icons a {
          width: 38px;
          height: 38px;
          background: #f5f5f5;
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .confirmed-icons img {
          width: 22px;
          height: 22px;
          object-fit: contain;
        }

        /* MAIN */
        .confirmed-main {
          min-height: 612px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 55px 20px;
          background: #fff;
        }

        .confirmed-content {
          width: 100%;
          max-width: 620px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 25px;
        }

        /* ILLUSTRATION */
        .confirmed-illustration {
          width: 270px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .confirmed-illustration svg {
          width: 100%;
          height: auto;
          display: block;
        }

        /* CONFIRMATION CARD */
        .confirmed-card {
          width: 308px;
          height: 380px;
          flex-shrink: 0;
          border: 2px solid #3c4242;
          border-radius: 14px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          position: relative;
          padding: 25px;
          background: #fff;
        }

        .confirmed-close {
          position: absolute;
          top: 10px;
          right: 15px;
          border: none;
          background: transparent;
          font-size: 30px;
          font-weight: 300;
          color: #cccccc;
          cursor: pointer;
        }

        .confirmed-check-area {
          width: 180px;
          height: 140px;
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
          margin-bottom: 5px;
        }

        .confirmed-check-circle {
          width: 104px;
          height: 104px;
          border: 2px solid #dedede;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1;
        }

        .confirmed-check-circle svg {
          width: 80px;
          height: 80px;
        }

        .confirmed-rays {
          position: absolute;
          inset: 0;
        }

        .ray {
          position: absolute;
          width: 25px;
          height: 2px;
          background: #d5d5d5;
        }

        .ray-one {
          left: 5px;
          top: 40px;
        }

        .ray-two {
          left: 17px;
          top: 16px;
          transform: rotate(35deg);
        }

        .ray-three {
          left: 17px;
          bottom: 16px;
          transform: rotate(-35deg);
        }

        .ray-four {
          right: 5px;
          top: 40px;
        }

        .ray-five {
          right: 17px;
          top: 16px;
          transform: rotate(-35deg);
        }

        .ray-six {
          right: 17px;
          bottom: 16px;
          transform: rotate(35deg);
        }

        .confirmed-card h1 {
          font-size: 25px;
          line-height: 1.15;
          text-align: center;
          color: #3c4242;
          margin: 22px 0 27px;
          font-weight: 700;
        }

        .continue-shopping {
          height: 45px;
          min-width: 157px;
          padding: 0 17px;
          border-radius: 7px;
          background: #8a33fd;
          color: white;
          text-decoration: none;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          transition: 0.2s;
        }

        .continue-shopping:hover {
          background: #7421e7;
        }

        .confirmation-closed {
          text-align: center;
        }

        .confirmation-closed button {
          padding: 12px 22px;
          border: none;
          border-radius: 7px;
          background: #8a33fd;
          color: white;
          cursor: pointer;
        }

        /* FOOTER */
        .confirmed-footer {
          width: 100%;
          background: #3c4242;
          color: white;
          padding: 63px 7% 30px;
        }

        .confirmed-footer-inner {
          width: 100%;
          max-width: 1250px;
          margin: 0 auto;
        }

        .confirmed-footer-content {
          display: grid;
          grid-template-columns: 1fr 1fr 1.2fr 2fr;
          gap: 35px;
          align-items: start;
        }

        .confirmed-footer-column {
          min-width: 0;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 17px;
        }

        .confirmed-footer-column h3 {
          font-size: 21px;
          line-height: 1.3;
          margin: 0 0 12px;
          color: white;
          font-weight: 600;
        }

        .confirmed-footer-column > a {
          font-size: 14px;
          line-height: 1.6;
          color: white;
          text-decoration: none;
          margin: 0;
          overflow-wrap: anywhere;
        }

        .confirmed-footer-column > a:hover,
        .confirmed-popular-links a:hover {
          text-decoration: underline;
        }

        .confirmed-download {
          margin-top: 48px;
          width: 100%;
        }

        .confirmed-download h3 {
          margin-bottom: 18px;
        }

        .confirmed-apps {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 15px;
        }

        .confirmed-apps a {
          display: block;
          line-height: 0;
        }

        .confirmed-apps img {
          width: 135px;
          height: 40px;
          object-fit: contain;
          display: block;
        }

        /* SOCIAL ICONS */
        .confirmed-social {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 25px;
        }

        .confirmed-social a {
          width: 34px;
          height: 34px;
          background: white;
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .confirmed-social img {
          width: 22px;
          height: 22px;
          object-fit: contain;
        }

        /* FOOTER DIVIDER */
        .footer-divider {
          border: 0;
          border-top: 1px solid rgba(255, 255, 255, 0.25);
          margin: 38px 0 0;
          width: 100%;
        }

        /* POPULAR CATEGORIES */
        .confirmed-popular {
          width: 100%;
          border-bottom: 1px solid rgba(255, 255, 255, 0.25);
        }

        .confirmed-popular summary {
          min-height: 68px;
          padding: 0 10px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          font-size: 20px;
          font-weight: 700;
          cursor: pointer;
          list-style: none;
          color: white;
        }

        .confirmed-popular summary::-webkit-details-marker {
          display: none;
        }

        .popular-arrow {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .popular-arrow img {
          width: 22px;
          height: 22px;
          object-fit: contain;
          filter: brightness(0) invert(1);
          transition: transform 0.2s;
        }

        .confirmed-popular[open] .popular-arrow img {
          transform: rotate(180deg);
        }

        .confirmed-popular-links {
          display: flex;
          flex-wrap: wrap;
          gap: 25px;
          padding: 10px 10px 20px;
        }

        .confirmed-popular-links a {
          color: white;
          font-size: 13px;
          text-decoration: none;
        }

        /* COPYRIGHT */
        .confirmed-copyright {
          width: 100%;
          margin: 38px auto 0;
          text-align: center;
          font-size: 13px;
          line-height: 1.7;
          font-weight: 600;
          color: white;
        }

        /* TABLET */
        @media (max-width: 950px) {
          .confirmed-header {
            padding: 0 4%;
            gap: 15px;
          }

          .confirmed-nav {
            gap: 15px;
          }

          .confirmed-nav a {
            font-size: 14px;
          }

          .confirmed-content {
            gap: 10px;
          }

          .confirmed-illustration {
            width: 235px;
          }

          .confirmed-card {
            width: 285px;
          }

          .confirmed-footer {
            padding-left: 4%;
            padding-right: 4%;
          }

          .confirmed-footer-content {
            gap: 20px;
            grid-template-columns: 1fr 1fr 1.2fr 1.7fr;
          }

          .confirmed-apps {
            gap: 8px;
          }

          .confirmed-apps img {
            width: 115px;
          }
        }

        /* MOBILE */
        @media (max-width: 650px) {
          .confirmed-header {
            min-height: 75px;
            flex-wrap: wrap;
            padding: 12px 4%;
            gap: 12px;
          }

          .confirmed-logo img {
            width: 75px;
          }

          .confirmed-nav {
            order: 4;
            width: 100%;
            overflow-x: auto;
            padding: 10px 0;
            gap: 22px;
          }

          .confirmed-nav a {
            font-size: 13px;
          }

          .confirmed-icons {
            gap: 5px;
          }

          .confirmed-icons a {
            width: 33px;
            height: 33px;
          }

          .confirmed-icons img {
            width: 20px;
            height: 20px;
          }

          .confirmed-main {
            min-height: 600px;
            padding: 50px 15px;
          }

          .confirmed-content {
            flex-direction: column;
            gap: 20px;
          }

          .confirmed-illustration {
            width: 190px;
            max-height: 235px;
            overflow: hidden;
          }

          .confirmed-card {
            width: min(100%, 310px);
            height: 350px;
          }

          .confirmed-footer {
            padding: 40px 5% 25px;
          }

          .confirmed-footer-content {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 35px 20px;
          }

          .confirmed-footer-column h3 {
            font-size: 17px;
          }

          .confirmed-footer-column > a {
            font-size: 12px;
          }

          .confirmed-download {
            margin-top: 30px;
          }

          .confirmed-apps {
            flex-direction: column;
            align-items: flex-start;
          }

          .confirmed-apps img {
            width: 125px;
          }

          .confirmed-social {
            gap: 7px;
          }

          .confirmed-social a {
            width: 30px;
            height: 30px;
          }

          .confirmed-social img {
            width: 19px;
            height: 19px;
          }

          .confirmed-popular summary {
            min-height: 60px;
            font-size: 17px;
          }

          .confirmed-popular-links {
            gap: 15px 20px;
          }

          .confirmed-copyright {
            margin-top: 25px;
            font-size: 11px;
            line-height: 1.7;
          }
        }

        @media (max-width: 380px) {
          .confirmed-footer-content {
            gap: 30px 12px;
          }

          .confirmed-apps img {
            width: 110px;
          }

          .confirmed-footer-column > a {
            font-size: 11px;
          }
        }
      `}</style>
    </main>
  );
}
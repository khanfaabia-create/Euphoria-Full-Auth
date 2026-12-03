
"use client";

export default function CartPage() {
  return (
    <main className="empty-cart-page">
      {/* HEADER */}
      <header className="cart-header">
        <a href="/" className="cart-logo">
          <img src="/images/auth/Logo.png" alt="Euphoria" />
        </a>

        <nav className="cart-nav">
          <a href="/products">Shop</a>
          <a href="/products">Men</a>
          <a href="/products">Women</a>
          <a href="/products">Combos</a>
          <a href="/products">Joggers</a>
        </nav>

        <div className="cart-search">
          <svg viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4 4" />
          </svg>
          <input type="text" placeholder="Search" />
        </div>

        <div className="cart-header-icons">
          <a href="/wishlist" aria-label="Wishlist">
            <img src="/images/auth/Component 1.png" alt="Wishlist" />
          </a>

          <a href="/my-account" aria-label="Account">
            <img src="/images/auth/Component 2.png" alt="Account" />
          </a>

          <a href="/cart" className="cart-active-icon" aria-label="Cart">
            <img src="/images/auth/Component 3.png" alt="Cart" />
          </a>
        </div>
      </header>

      {/* EMPTY CART */}
      <section className="empty-cart-section">
        <div className="empty-cart-content">
          <div className="empty-cart-image">
            <svg
              viewBox="0 0 430 330"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Empty shopping cart"
            >
              <ellipse cx="218" cy="298" rx="170" ry="17" fill="#e8e8e8" />

              {/* Basket handles */}
              <path
                d="M245 118 L278 53 Q281 48 286 52 L291 56 L258 126"
                fill="#dedede"
                stroke="#3c4242"
                strokeWidth="6"
                strokeLinejoin="round"
              />

              <path
                d="M328 54 L364 111"
                fill="none"
                stroke="#3c4242"
                strokeWidth="7"
                strokeLinecap="round"
              />

              {/* Basket */}
              <path
                d="M211 112 L387 112 L367 237 Q365 248 351 248 L233 248 Q221 248 219 235Z"
                fill="#f7f7f7"
                stroke="#3c4242"
                strokeWidth="7"
                strokeLinejoin="round"
              />

              <path
                d="M208 112 Q207 102 219 102 L389 102 Q401 102 400 114 L398 129 L211 129Z"
                fill="#8a33fd"
                stroke="#3c4242"
                strokeWidth="7"
                strokeLinejoin="round"
              />

              <g
                fill="none"
                stroke="#3c4242"
                strokeWidth="7"
                strokeLinecap="round"
              >
                <path d="M237 137 L241 230" />
                <path d="M267 137 L268 235" />
                <path d="M301 137 L301 235" />
                <path d="M333 137 L331 235" />
                <path d="M365 137 L356 230" />
              </g>

              {/* Shopping box */}
              <path
                d="M44 151 L149 112 L255 150 L255 275 L149 320 L44 278Z"
                fill="#f7f7f7"
                stroke="#3c4242"
                strokeWidth="7"
                strokeLinejoin="round"
              />

              <path
                d="M50 158 L149 195 L149 307 L50 272Z"
                fill="#ffffff"
                stroke="#3c4242"
                strokeWidth="5"
              />

              <path
                d="M149 195 L248 156 L248 268 L149 307Z"
                fill="#f2f2f2"
                stroke="#3c4242"
                strokeWidth="5"
              />

              <path
                d="M51 221 L149 254 L149 292 L51 258Z"
                fill="#8a33fd"
                stroke="#3c4242"
                strokeWidth="5"
              />

              <path
                d="M149 254 L248 215 L248 252 L149 292Z"
                fill="#ffffff"
                stroke="#3c4242"
                strokeWidth="5"
              />

              {/* Box flaps */}
              <path
                d="M44 151 L116 117 L149 195 L68 174Z"
                fill="#eeeeee"
                stroke="#3c4242"
                strokeWidth="6"
                strokeLinejoin="round"
              />

              <path
                d="M149 195 L255 150 L285 179 L179 222Z"
                fill="#e6e6e6"
                stroke="#3c4242"
                strokeWidth="6"
                strokeLinejoin="round"
              />

              <path
                d="M44 151 L149 195 L68 225 L39 190Z"
                fill="#dedede"
                stroke="#3c4242"
                strokeWidth="6"
                strokeLinejoin="round"
              />

              {/* Sad message */}
              <path
                d="M8 13 Q8 4 20 5 L179 13 Q193 14 193 27 L193 107 Q193 119 181 120 L170 120 L173 173 L145 122 L24 130 Q10 130 10 117Z"
                fill="#f7f7f7"
                stroke="#3c4242"
                strokeWidth="7"
                strokeLinejoin="round"
              />

              <path
                d="M16 106 L184 97 L184 118 L24 127Z"
                fill="#8a33fd"
              />

              <circle cx="77" cy="58" r="6" fill="#3c4242" />
              <circle cx="135" cy="58" r="6" fill="#3c4242" />

              <path
                d="M94 89 Q107 66 125 89"
                fill="none"
                stroke="#3c4242"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <h1>Your cart is empty and sad :(</h1>

          <p>Add something to make it happy!</p>

          <a href="/products" className="continue-shopping-btn">
            Continue Shopping
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="euphoria-cart-footer">
        <div className="cart-footer-container">
          {/* NEED HELP */}
          <div className="cart-footer-column">
            <h3>Need Help</h3>

            <a href="/contact-details">Contact Us</a>
            <a href="/my-orders">Track Order</a>
            <a href="/contact-details">Returns &amp; Refunds</a>
            <a href="/contact-details">FAQ's</a>
            <a href="/contact-details">Career</a>

            {/* SOCIAL ICONS */}
            <div className="cart-social-icons">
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
          <div className="cart-footer-column">
            <h3>Company</h3>

            <a href="/about-us">About Us</a>
            <a href="/about-us">euphoria Blog</a>
            <a href="/about-us">euphoriastan</a>
            <a href="/contact-details">Collaboration</a>
            <a href="/contact-details">Media</a>
          </div>

          {/* MORE INFO */}
          <div className="cart-footer-column">
            <h3>More Info</h3>

            <a href="/terms-and-conditions">Terms and Conditions</a>
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/shipping-policy">Shipping Policy</a>
            <a href="/sitemap">Sitemap</a>
          </div>

          {/* LOCATION */}
          <div className="cart-footer-column cart-location">
            <h3>Location</h3>

            <a href="mailto:support@euphoria.in">
              support@euphoria.in
            </a>

            <p>Eklingpura Chouraha, Ahmedabad Main Road</p>

            <p>
              (NH 8- Near Mahadev Hotel) Udaipur, India- 313002
            </p>

            <h3 className="cart-download-title">
              Download The App
            </h3>

            <div className="cart-app-images">
              <a href="https://play.google.com/store" target="_blank" rel="noreferrer">
                <img
                  src="/images/auth/Group (2).png"
                  alt="Google Play"
                />
              </a>

              <a href="https://www.apple.com/app-store/" target="_blank" rel="noreferrer">
                <img
                  src="/images/auth/Group.png"
                  alt="App Store"
                />
              </a>
            </div>
          </div>
        </div>

        {/* POPULAR CATEGORIES */}
        <div className="cart-popular-categories">
          <details>
            <summary>Popular Categories</summary>

            <div className="cart-category-links">
              <a href="/products">Men</a>
              <a href="/products">Women</a>
              <a href="/products">Kids</a>
              <a href="/products">Joggers</a>
              <a href="/products">T-Shirts</a>
              <a href="/products">Summer Collection</a>
            </div>
          </details>
        </div>

        {/* COPYRIGHT */}
        <div className="cart-copyright">
          Copyright © 2023 Euphoria Folks Pvt Ltd. All rights reserved.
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

        /* HEADER */
        .cart-header {
          width: 100%;
          height: 88px;
          padding: 0 7%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
          background: #fff;
          border-bottom: 1px solid #ddd;
        }

        .cart-logo img {
          width: 90px;
          display: block;
          object-fit: contain;
        }

        .cart-nav {
          display: flex;
          align-items: center;
          gap: 34px;
        }

        .cart-nav a {
          text-decoration: none;
          color: #3c4242;
          font-size: 16px;
          white-space: nowrap;
        }

        .cart-search {
          height: 36px;
          width: 220px;
          background: #f5f5f5;
          border-radius: 7px;
          display: flex;
          align-items: center;
          padding: 0 13px;
          gap: 10px;
          flex-shrink: 0;
        }

        .cart-search svg {
          width: 17px;
          height: 17px;
          fill: none;
          stroke: #777;
          stroke-width: 1.6;
          stroke-linecap: round;
        }

        .cart-search input {
          border: none;
          outline: none;
          width: 100%;
          background: transparent;
          font-size: 13px;
        }

        /* HEADER ICONS */
        .cart-header-icons {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .cart-header-icons a {
          width: 38px;
          height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f5f5f5;
          border-radius: 9px;
          text-decoration: none;
        }

        .cart-header-icons a img {
          width: 20px;
          height: 20px;
          object-fit: contain;
          display: block;
        }

        /* CART ICON - ORIGINAL IMAGE APPEARANCE */
        .cart-header-icons .cart-active-icon {
          background: #f5f5f5 !important;
          border: none;
        }

        .cart-header-icons .cart-active-icon img {
          width: 20px;
          height: 20px;
          object-fit: contain;
          display: block;
          filter: none !important;
        }

        /* EMPTY CART */
        .empty-cart-section {
          width: 100%;
          min-height: 612px;
          background: #f7f7f7;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 20px;
        }

        .empty-cart-content {
          width: 100%;
          display: flex;
          align-items: center;
          flex-direction: column;
          text-align: center;
        }

        .empty-cart-image {
          width: 430px;
          max-width: 100%;
          margin-bottom: 12px;
        }

        .empty-cart-image svg {
          width: 100%;
          height: auto;
          display: block;
        }

        .empty-cart-content h1 {
          margin: 20px 0 7px;
          font-size: 28px;
          line-height: 1.3;
          color: #080808;
          font-weight: 700;
        }

        .empty-cart-content p {
          margin: 0;
          font-size: 14px;
          color: #807f7f;
        }

        .continue-shopping-btn {
          width: 202px;
          height: 45px;
          background: #8a33fd;
          color: white;
          border-radius: 7px;
          text-decoration: none;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          font-weight: 600;
          margin-top: 40px;
          transition: 0.2s;
        }

        .continue-shopping-btn:hover {
          background: #7421e7;
        }

        /* FOOTER */
        .euphoria-cart-footer {
          width: 100%;
          background: #3c4242;
          color: white;
          padding: 63px 7% 30px;
        }

        .cart-footer-container {
          max-width: 1250px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1fr 1.2fr 2fr;
          gap: 35px;
        }

        .cart-footer-column {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 17px;
        }

        .cart-footer-column h3 {
          margin: 0 0 12px;
          font-size: 21px;
          font-weight: 700;
          color: white;
        }

        .cart-footer-column a,
        .cart-footer-column p {
          margin: 0;
          color: white;
          text-decoration: none;
          font-size: 14px;
          line-height: 1.6;
        }

        .cart-footer-column a:hover,
        .cart-category-links a:hover {
          text-decoration: underline;
        }

        /* SOCIAL ICONS UNDER NEED HELP */
        .cart-social-icons {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-top: 50px;
        }

        .cart-social-icons a {
          width: 34px;
          height: 34px;
          border-radius: 9px;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .cart-social-icons img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
        }

        /* LOCATION */
        .cart-footer-column.cart-location {
          gap: 14px;
        }

        .cart-footer-column .cart-download-title {
          margin-top: 65px;
          margin-bottom: 5px;
        }

        .cart-app-images {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 15px;
        }

        .cart-app-images a {
          display: inline-block;
        }

        .cart-app-images img {
          width: 135px;
          height: 40px;
          object-fit: contain;
          display: block;
        }

        /* POPULAR CATEGORIES */
        .cart-popular-categories {
          max-width: 1250px;
          margin: 40px auto 0;
          border-top: 1px solid #ffffff45;
          border-bottom: 1px solid #ffffff45;
        }

        .cart-popular-categories summary {
          height: 68px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 10px;
          font-size: 20px;
          font-weight: 700;
          cursor: pointer;
          list-style: none;
        }

        .cart-popular-categories summary::-webkit-details-marker {
          display: none;
        }

        .cart-popular-categories summary::after {
          content: "";
          width: 10px;
          height: 10px;
          border-right: 2px solid white;
          border-bottom: 2px solid white;
          transform: rotate(45deg);
          margin-right: 8px;
          margin-top: -5px;
        }

        .cart-popular-categories details[open] summary::after {
          transform: rotate(225deg);
          margin-top: 5px;
        }

        .cart-category-links {
          display: flex;
          flex-wrap: wrap;
          gap: 25px;
          padding: 10px 10px 20px;
        }

        .cart-category-links a {
          color: white;
          text-decoration: none;
          font-size: 13px;
        }

        /* COPYRIGHT */
        .cart-copyright {
          max-width: 1250px;
          margin: 38px auto 0;
          text-align: center;
          font-size: 13px;
          font-weight: 600;
          color: white;
        }

        /* TABLET */
        @media (max-width: 950px) {
          .cart-header {
            padding: 0 4%;
            gap: 15px;
          }

          .cart-nav {
            gap: 15px;
          }

          .cart-search {
            width: 145px;
          }

          .cart-footer-container {
            gap: 20px;
          }
        }

        /* MOBILE */
        @media (max-width: 650px) {
          .cart-header {
            height: auto;
            min-height: 75px;
            flex-wrap: wrap;
            padding: 12px 4%;
          }

          .cart-logo img {
            width: 75px;
          }

          .cart-nav {
            order: 4;
            width: 100%;
            overflow-x: auto;
            padding: 10px 0;
          }

          .cart-nav a {
            font-size: 13px;
          }

          .cart-search {
            width: 110px;
          }

          .cart-header-icons {
            gap: 5px;
          }

          .cart-header-icons a {
            width: 33px;
            height: 33px;
          }

          .cart-header-icons a img {
            width: 18px;
            height: 18px;
          }

          .empty-cart-section {
            min-height: 580px;
            padding: 45px 15px;
          }

          .empty-cart-image {
            width: 340px;
          }

          .empty-cart-content h1 {
            font-size: 22px;
          }

          .empty-cart-content p {
            font-size: 13px;
          }

          .continue-shopping-btn {
            margin-top: 30px;
          }

          .euphoria-cart-footer {
            padding: 40px 5% 25px;
          }

          .cart-footer-container {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 35px 20px;
          }

          .cart-footer-column h3 {
            font-size: 17px;
          }

          .cart-footer-column a,
          .cart-footer-column p {
            font-size: 12px;
          }

          .cart-footer-column .cart-download-title {
            margin-top: 30px;
          }

          .cart-app-images {
            flex-direction: column;
            align-items: flex-start;
          }

          .cart-app-images img {
            width: 125px;
          }

          .cart-social-icons {
            margin-top: 35px;
          }

          .cart-copyright {
            line-height: 1.7;
          }
        }

        @media (max-width: 350px) {
          .cart-footer-container {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </main>
  );
}

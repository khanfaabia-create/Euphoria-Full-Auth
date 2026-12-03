
"use client";

import { useMemo, useState } from "react";

type CartProduct = {
  id: number;
  name: string;
  color: string;
  size: string;
  price: number;
  quantity: number;
  shipping: number;
  image: string;
};

const initialProducts: CartProduct[] = [
  {
    id: 1,
    name: "Blue Flower Print Crop Top",
    color: "Yellow",
    size: "M",
    price: 29,
    quantity: 1,
    shipping: 0,
    image: "/images/auth/Product40.png",
  },
  {
    id: 2,
    name: "Levender Hoodie",
    color: "Levender",
    size: "XXL",
    price: 119,
    quantity: 2,
    shipping: 0,
    image: "/images/auth/Frame 44.png",
  },
  {
    id: 3,
    name: "Black Sweatshirt",
    color: "Black",
    size: "XXL",
    price: 123,
    quantity: 2,
    shipping: 5,
    image: "/images/auth/Product (2).png",
  },
];

export default function CartPage() {
  const [products, setProducts] = useState<CartProduct[]>(initialProducts);
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");

  const subtotal = useMemo(
    () =>
      products.reduce(
        (total, product) => total + product.price * product.quantity,
        0
      ),
    [products]
  );

  const shipping = useMemo(
    () => products.reduce((total, product) => total + product.shipping, 0),
    [products]
  );

  const grandTotal = Math.max(0, subtotal + shipping - discount);

  const updateQuantity = (id: number, amount: number) => {
    setProducts((previous) =>
      previous.map((product) =>
        product.id === id
          ? { ...product, quantity: Math.max(1, product.quantity + amount) }
          : product
      )
    );
    setDiscount(0);
    setCouponMessage("");
  };

  const removeProduct = (id: number) => {
    setProducts((previous) =>
      previous.filter((product) => product.id !== id)
    );
    setDiscount(0);
    setCouponMessage("");
  };

  const applyCoupon = () => {
    if (!coupon.trim()) {
      setCouponMessage("Please enter a coupon code.");
      setDiscount(0);
      return;
    }

    if (coupon.trim().toUpperCase() === "EUPHORIA10") {
      const newDiscount = subtotal * 0.1;
      setDiscount(newDiscount);
      setCouponMessage("Congratulations! 10% discount applied.");
    } else {
      setDiscount(0);
      setCouponMessage("Invalid coupon code. Please try again.");
    }
  };

  return (
    <main className="cart-page">
      {/* HEADER */}
      <header className="cart-header">
        <a href="/" className="cart-logo">
          <img src="/images/auth/Logo.png" alt="Euphoria Logo" />
        </a>

        <nav className="cart-nav">
          <a href="/products">Shop</a>
          <a href="/products?category=Men">Men</a>
          <a href="/products?category=Women">Women</a>
          <a href="/products?category=Kids">Combos</a>
          <a href="/products?category=Joggers">Joggers</a>
        </nav>

        <div className="cart-search">
          <span>⌕</span>
          <input
            placeholder="Search"
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                window.location.href =
                  "/products?search=" +
                  encodeURIComponent(event.currentTarget.value);
              }
            }}
          />
        </div>

        {/* THREE HEADER ICONS */}
        <div className="cart-header-icons">
          {/* WISHLIST */}
          <a href="/wishlist" aria-label="Wishlist">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.8 8.8c0 5.1-8.8 11-8.8 11s-8.8-5.9-8.8-11A4.8 4.8 0 0 1 12 6.5a4.8 4.8 0 0 1 8.8 2.3Z" />
            </svg>
          </a>

          {/* ACCOUNT */}
          <a href="/login" aria-label="Account">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="8" r="3.5" />
              <path d="M5 20c.5-3.5 3.2-5.5 7-5.5s6.5 2 7 5.5" />
            </svg>
          </a>

          {/* SHOPPING CART - YOUR ORIGINAL IMAGE */}
          <a
            href="/cart"
            className="cart-bag"
            aria-label="Shopping cart"
            aria-current="page"
          >
            <img
              src="/images/auth/shopping cart.png"
              alt="Shopping Cart"
            />
          </a>
        </div>
      </header>

      {/* BREADCRUMB */}
      <section className="cart-intro">
        <div className="cart-breadcrumb">
          <a href="/">Home</a>
          <span>›</span>
          <span>Add To Cart</span>
        </div>

        <p>
          Please fill in the fields below and click place order
          to complete your purchase!
        </p>

        <p>
          Already registered? <a href="/login">Please login here</a>
        </p>
      </section>

      {/* CART SECTION */}
      <section className="cart-section">
        {products.length > 0 ? (
          <>
            <div className="cart-table-wrapper">
              <div className="cart-table">
                <div className="cart-table-heading">
                  <span>Product Details</span>
                  <span>Price</span>
                  <span>Quantity</span>
                  <span>Shipping</span>
                  <span>Subtotal</span>
                  <span>Action</span>
                </div>

                <div className="cart-products">
                  {products.map((product) => (
                    <div className="cart-product-row" key={product.id}>
                      <div className="cart-product-details">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="cart-product-image"
                        />

                        <div className="cart-product-info">
                          <h3>{product.name}</h3>
                          <p>Color : {product.color}</p>
                          <p>Size : {product.size}</p>
                        </div>
                      </div>

                      <div className="cart-price">
                        <span className="mobile-label">Price</span>
                        ${product.price.toFixed(2)}
                      </div>

                      <div className="cart-quantity">
                        <span className="mobile-label">Quantity</span>

                        <div className="quantity-control">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, -1)}
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>

                          <span>{product.quantity}</span>

                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, 1)}
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="cart-shipping">
                        <span className="mobile-label">Shipping</span>
                        {product.shipping === 0
                          ? "Free"
                          : `$${product.shipping.toFixed(2)}`}
                      </div>

                      <div className="cart-line-total">
                        <span className="mobile-label">Subtotal</span>
                        ${(product.price * product.quantity).toFixed(2)}
                      </div>

                      <div className="cart-action">
                        <span className="mobile-label">Action</span>

                        <button
                          className="cart-delete"
                          type="button"
                          onClick={() => removeProduct(product.id)}
                          aria-label={`Remove ${product.name}`}
                        >
                          <svg
                            width="20"
                            height="21"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M3 6h18" />
                            <path d="M8 6V4h8v2" />
                            <path d="M19 6l-1 14H6L5 6" />
                            <path d="M10 10v7M14 10v7" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* CART BOTTOM */}
            <div className="cart-bottom">
              <div className="cart-discount">
                <h2>Discount Codes</h2>
                <p>Enter your coupon code if you have one.</p>

                <div className="coupon-input">
                  <input
                    type="text"
                    placeholder="Coupon code"
                    value={coupon}
                    onChange={(event) => setCoupon(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") applyCoupon();
                    }}
                  />

                  <button type="button" onClick={applyCoupon}>
                    Apply Coupon
                  </button>
                </div>

                {couponMessage && (
                  <p
                    className={
                      discount > 0 ? "coupon-success" : "coupon-error"
                    }
                  >
                    {couponMessage}
                  </p>
                )}

                <a href="/products" className="continue-shopping">
                  Continue Shopping
                </a>
              </div>

              <div className="cart-total-box">
                <div className="total-row">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>

                <div className="total-row">
                  <span>Shipping</span>
                  <span>${shipping.toFixed(2)}</span>
                </div>

                {discount > 0 && (
                  <div className="total-row discount-row">
                    <span>Discount (10%)</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}

                <div className="total-row grand-total">
                  <span>Grand Total</span>
                  <span>${grandTotal.toFixed(2)}</span>
                </div>

                <div className="checkout-button-area">
                  <a href="/checkout" className="checkout-button">
                    Proceed To Checkout
                  </a>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="cart-empty">
            <div className="empty-cart-icon">🛒</div>
            <h2>Your Cart Is Empty!</h2>
            <p>Looks like you haven't added anything to your cart yet.</p>
            <a href="/products">Continue Shopping</a>
          </div>
        )}
      </section>

      {/* FOOTER */}
      <footer className="orders-footer">
        <div className="footer-main">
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

      {/* CSS */}
      <style jsx global>{`
        * {
          box-sizing: border-box;
        }

        .cart-page {
          width: 100%;
          background: #fff;
          color: #3c4242;
          font-family: Arial, Helvetica, sans-serif;
          overflow-x: hidden;
        }

        /* HEADER */
        .cart-header {
          min-height: 75px;
          padding: 0 7%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
          border-bottom: 1px solid #eee;
          background: white;
        }

        .cart-logo {
          width: 100px;
          flex-shrink: 0;
        }

        .cart-logo img {
          width: 100%;
          height: auto;
          object-fit: contain;
        }

        .cart-nav {
          display: flex;
          align-items: center;
          gap: 29px;
        }

        .cart-nav a {
          color: #555;
          font-size: 15px;
          text-decoration: none;
          transition: color 0.2s;
        }

        .cart-nav a:hover {
          color: #8a33fd;
        }

        .cart-search {
          height: 42px;
          width: 185px;
          background: #f6f6f6;
          border-radius: 8px;
          display: flex;
          align-items: center;
          padding: 0 12px;
          gap: 8px;
        }

        .cart-search span {
          font-size: 23px;
          color: #777;
        }

        .cart-search input {
          width: 100%;
          border: none;
          outline: none;
          background: transparent;
          font-size: 12px;
        }

        /* THREE HEADER ICONS */
        .cart-header-icons {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }

        .cart-header-icons a {
          width: 38px;
          height: 38px;
          background: #f5f5f5;
          border: 1px solid #eee;
          border-radius: 8px;
          display: flex;
          justify-content: center;
          align-items: center;
          text-decoration: none;
          color: #777;
          transition: 0.2s ease;
        }

        .cart-header-icons a:hover {
          border-color: #8a33fd;
          color: #8a33fd;
        }

        .cart-header-icons svg {
          width: 20px;
          height: 20px;
          fill: none;
          stroke: currentColor;
          stroke-width: 1.5;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .cart-header-icons .cart-bag {
          background: #8a33fd;
          border-color: #8a33fd;
        }

        .cart-header-icons .cart-bag img {
          width: 20px;
          height: 20px;
          object-fit: contain;
          display: block;
        }

        .cart-header-icons .cart-bag:hover {
          background: #7023d8;
        }

        /* INTRO */
        .cart-intro {
          padding: 34px 7% 31px;
        }

        .cart-breadcrumb {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 23px;
          font-size: 13px;
        }

        .cart-breadcrumb a {
          color: #777;
          text-decoration: none;
        }

        .cart-breadcrumb span:last-child {
          color: #333;
        }

        .cart-intro p {
          color: #999;
          font-size: 11px;
          margin: 5px 0;
        }

        .cart-intro p a {
          color: #8a33fd;
          font-weight: bold;
          text-decoration: none;
        }

        /* CART TABLE */
        .cart-section {
          width: 100%;
        }

        .cart-table-wrapper {
          width: 100%;
          overflow-x: auto;
          padding-bottom: 5px;
          -webkit-overflow-scrolling: touch;
        }

        .cart-table {
          width: 100%;
          min-width: 950px;
        }

        .cart-table-heading,
        .cart-product-row {
          display: grid;
          grid-template-columns:
            minmax(260px, 2.2fr)
            minmax(85px, 0.8fr)
            minmax(115px, 1fr)
            minmax(95px, 1fr)
            minmax(100px, 1fr)
            minmax(65px, 0.4fr);
          align-items: center;
          gap: 15px;
        }

        .cart-table-heading {
          background: #3c4242;
          color: white;
          min-height: 58px;
          padding: 0 7%;
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
        }

        .cart-products {
          padding: 20px 7% 0;
        }

        .cart-product-row {
          min-height: 151px;
          border-bottom: 1px solid #d7d7d7;
        }

        .cart-product-row:last-child {
          border-bottom: none;
        }

        .cart-product-details {
          display: flex;
          align-items: center;
          gap: 14px;
          min-width: 0;
        }

        .cart-product-image {
          width: 73px;
          height: 83px;
          object-fit: cover;
          border-radius: 9px;
          background: #f2f2f2;
          flex-shrink: 0;
        }

        .cart-product-info h3 {
          font-size: 13px;
          font-weight: 600;
          margin: 0 0 8px;
          color: #3c4242;
        }

        .cart-product-info p {
          color: #888;
          font-size: 10px;
          margin: 5px 0;
        }

        .cart-price,
        .cart-line-total {
          text-align: center;
          font-size: 12px;
          font-weight: 600;
        }

        .cart-quantity {
          display: flex;
          justify-content: center;
        }

        .quantity-control {
          height: 32px;
          min-width: 85px;
          padding: 0 10px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          background: #f6f6f6;
          border-radius: 8px;
          font-size: 12px;
        }

        .quantity-control button {
          border: none;
          background: transparent;
          cursor: pointer;
          color: #555;
          font-size: 19px;
          padding: 0 2px;
          line-height: 1;
        }

        .quantity-control button:hover {
          color: #8a33fd;
        }

        .cart-shipping {
          text-align: center;
          color: #888;
          font-size: 12px;
        }

        .cart-action {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .cart-delete {
          border: none;
          background: transparent;
          color: #8a33fd;
          cursor: pointer;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 8px;
        }

        .cart-delete:hover {
          color: #e53935;
        }

        .mobile-label {
          display: none;
        }

        /* EMPTY CART */
        .cart-empty {
          padding: 80px 20px;
          text-align: center;
        }

        .empty-cart-icon {
          font-size: 45px;
          margin-bottom: 15px;
        }

        .cart-empty h2 {
          font-size: 24px;
        }

        .cart-empty p {
          color: #888;
          font-size: 14px;
        }

        .cart-empty a {
          display: inline-block;
          background: #8a33fd;
          color: white;
          text-decoration: none;
          padding: 13px 25px;
          border-radius: 8px;
          margin-top: 15px;
        }

        /* CART BOTTOM */
        .cart-bottom {
          margin-top: 30px;
          display: grid;
          grid-template-columns: 1.85fr 1fr;
          background: #f6f6f6;
        }

        .cart-discount {
          padding: 30px 11.3%;
        }

        .cart-discount h2 {
          font-size: 16px;
          margin: 0 0 9px;
        }

        .cart-discount > p {
          color: #999;
          font-size: 11px;
          margin-bottom: 27px;
        }

        .coupon-input {
          display: flex;
          width: 260px;
          height: 36px;
          border: 1px solid #ccc;
          border-radius: 9px;
          overflow: hidden;
          background: white;
        }

        .coupon-input input {
          min-width: 0;
          width: 58%;
          padding: 0 10px;
          border: none;
          outline: none;
          font-size: 11px;
        }

        .coupon-input button {
          flex: 1;
          border: none;
          background: #8a33fd;
          color: white;
          cursor: pointer;
          font-size: 11px;
        }

        .coupon-input button:hover,
        .checkout-button:hover {
          background: #7023d8;
        }

        .cart-discount .coupon-success,
        .cart-discount .coupon-error {
          margin: 10px 0;
          font-size: 11px;
        }

        .coupon-success {
          color: green !important;
        }

        .coupon-error {
          color: #d33 !important;
        }

        .continue-shopping {
          width: 160px;
          height: 35px;
          display: flex;
          justify-content: center;
          align-items: center;
          border: 1px solid #ccc;
          border-radius: 7px;
          color: #444;
          text-decoration: none;
          background: white;
          font-size: 11px;
          margin-top: 25px;
        }

        .continue-shopping:hover {
          border-color: #8a33fd;
          color: #8a33fd;
        }

        /* TOTAL */
        .cart-total-box {
          background: #f2f2f2;
          padding: 28px 12% 0;
        }

        .total-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
          font-size: 14px;
        }

        .grand-total {
          padding-top: 15px;
          margin-top: 14px;
          margin-bottom: 0;
          font-weight: bold;
          border-top: 1px solid #ccc;
        }

        .discount-row {
          color: #159447;
        }

        .checkout-button-area {
          margin-top: 32px;
          border-top: 1px solid #ccc;
          padding: 34px 0;
          display: flex;
          justify-content: center;
        }

        .checkout-button {
          background: #8a33fd;
          color: white;
          padding: 12px 23px;
          border-radius: 7px;
          text-decoration: none;
          font-size: 12px;
          text-align: center;
          transition: background 0.2s;
        }

        /* FOOTER */
        .orders-footer {
          width: 100%;
          background: #3c4141 !important;
          color: #fff !important;
          padding: 60px 45px 30px;
          display: block;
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
          color: #fff !important;
          font-size: 20px;
          font-weight: 600;
          margin: 0 0 10px;
        }

        .orders-footer .footer-column > a {
          color: #fff !important;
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
          background: #fff;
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
          color: #fff;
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
          color: #fff !important;
          font-size: 13px;
          text-decoration: none;
        }

        .orders-footer .footer-copyright {
          max-width: 1250px;
          margin: 35px auto 0;
          padding-top: 5px;
          color: #fff !important;
          text-align: center;
          font-size: 12px;
          font-weight: 600;
        }

        /* TABLET */
        @media (max-width: 1000px) {
          .cart-header {
            padding: 0 4%;
            gap: 15px;
          }

          .cart-nav {
            gap: 15px;
          }

          .cart-table {
            min-width: 950px;
          }

          .cart-table-heading {
            padding-left: 4%;
            padding-right: 4%;
          }

          .cart-products {
            padding-left: 4%;
            padding-right: 4%;
          }

          .orders-footer .footer-main {
            grid-template-columns: repeat(2, 1fr);
            gap: 40px;
          }
        }

        /* MOBILE */
        @media (max-width: 700px) {
          .cart-header {
            height: auto;
            min-height: 70px;
            padding: 12px 4%;
            flex-wrap: wrap;
          }

          .cart-logo {
            width: 85px;
          }

          .cart-nav {
            order: 3;
            width: 100%;
            justify-content: center;
            gap: 19px;
            overflow-x: auto;
            padding: 8px 0;
          }

          .cart-nav a {
            font-size: 12px;
            white-space: nowrap;
          }

          .cart-search {
            width: 130px;
            height: 35px;
          }

          .cart-header-icons {
            gap: 5px;
          }

          .cart-header-icons a {
            width: 31px;
            height: 31px;
          }

          .cart-header-icons svg {
            width: 18px;
            height: 18px;
          }

          .cart-header-icons .cart-bag img {
            width: 18px;
            height: 18px;
          }

          .cart-intro {
            padding: 25px 5%;
          }

          .cart-table {
            min-width: 950px;
          }

          .cart-table-heading {
            min-height: 55px;
            padding: 0 18px;
            font-size: 11px;
            gap: 10px;
          }

          .cart-products {
            padding: 5px 18px 0;
          }

          .cart-product-row {
            min-height: 125px;
            padding: 15px 0;
            gap: 10px;
          }

          .cart-product-image {
            width: 65px;
            height: 78px;
          }

          .cart-product-info h3 {
            font-size: 12px;
          }

          .cart-product-info p {
            font-size: 10px;
          }

          .cart-price,
          .cart-line-total,
          .cart-shipping {
            font-size: 11px;
          }

          .quantity-control {
            min-width: 78px;
            height: 30px;
            gap: 8px;
            padding: 0 7px;
          }

          .cart-delete svg {
            width: 18px;
            height: 18px;
          }

          .mobile-label {
            display: none;
          }

          .cart-bottom {
            grid-template-columns: 1fr;
          }

          .cart-discount {
            padding: 30px 7%;
          }

          .cart-total-box {
            padding: 28px 7% 0;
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

        /* SMALL MOBILE */
        @media (max-width: 400px) {
          .cart-search {
            width: 105px;
          }

          .cart-nav {
            gap: 13px;
          }

          .coupon-input {
            width: 100%;
            max-width: 260px;
          }

          .orders-footer .footer-main {
            grid-template-columns: 1fr 1fr;
          }

          .orders-footer .app-buttons {
            gap: 12px;
          }

          .orders-footer .popular-categories summary {
            font-size: 15px;
          }
        }
      `}</style>
    </main>
  );
}

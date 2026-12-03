"use client";

import { useState } from "react";

const products = [
  { id: 1, name: "Knitted Joggers", price: 30, image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600", category: "Men" },
  { id: 2, name: "Summer Dress", price: 45, image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600", category: "Women" },
  { id: 3, name: "Classic T-Shirt", price: 25, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600", category: "Men" },
  { id: 4, name: "Urban Fashion", price: 55, image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600", category: "Women" },
];

export default function HomeClient() {
  const [search, setSearch] = useState("");
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [cart, setCart] = useState<number[]>([]);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  function toggleWishlist(id: number) {
    setWishlist((old) =>
      old.includes(id) ? old.filter((item) => item !== id) : [...old, id]
    );
  }

  function addToCart(id: number) {
    setCart((old) => [...old, id]);
    alert("Product added to cart!");
  }

  return (
    <main className="euphoria-home">
      <style jsx global>{`
        * {
          box-sizing: border-box;
        }

        html, body {
          margin: 0;
          padding: 0;
          width: 100%;
          font-family: Arial, sans-serif;
          color: #222;
        }

        a {
          text-decoration: none;
          color: inherit;
        }

        button {
          cursor: pointer;
        }

        /* HEADER */

        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 18px 6%;
          background: white;
          border-bottom: 1px solid #eee;
          gap: 20px;
          flex-wrap: nowrap;
        }

        .logo-image {
          width: 150px;
          height: auto;
          object-fit: contain;
          display: block;
        }

        .nav {
          display: flex;
          gap: 22px;
          font-weight: 600;
          font-size: 14px;
        }

        .search {
          padding: 12px;
          background: #f5f5f5;
          border: 0;
          border-radius: 8px;
          width: 210px;
        }

        /* HEADER ICONS - UPDATED */

        .header-icons {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          flex-shrink: 0;
        }

        .header-icons a {
          width: 42px;
          height: 42px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f5f5f5;
          border-radius: 8px;
          overflow: hidden;
          text-decoration: none;
          flex-shrink: 0;
        }

        .header-icons img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: center;
        }

        /* HERO */

        .hero {
          width: 100%;
          margin: 0;
          padding: 0;
          overflow: hidden;
        }

        .hero-banner-link {
          display: block;
          width: 100%;
          line-height: 0;
        }

        .hero-banner {
          display: block;
          width: 100%;
          height: auto;
          object-fit: contain;
        }

        /* SUMMER COLLECTION */

        .summer-collection {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 20px;
          width: 100%;
          padding: 30px 5%;
        }

        .summer-card {
          display: block;
          position: relative;
          width: 100%;
          overflow: hidden;
          border-radius: 10px;
          background: transparent;
        }

        .summer-card > img {
          display: block;
          width: 100%;
          height: auto;
          object-fit: contain;
          transition: transform 0.3s ease;
        }

        .summer-card:not(.fashion-card):hover > img {
          transform: scale(1.02);
        }

        /* TWO FASHION PICTURES */

        .fashion-pictures .summer-card {
          height: 620px;
          width: 100%;
          position: relative;
          overflow: hidden;
          display: block;
        }

        .fashion-pictures .fashion-background {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          transition: transform 0.3s ease;
          z-index: 1;
        }

        .fashion-pictures .fashion-card:hover .fashion-background {
          transform: scale(1.02);
        }

        .fashion-pictures .fashion-text-overlay {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) !important;
          width: 85%;
          height: auto;
          max-height: 90%;
          object-fit: contain;
          object-position: center;
          z-index: 2;
          pointer-events: none;
        }

        .fashion-pictures .summer-card:not(.fashion-card) > img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
        }

        /* CATEGORY HEADING */

        .category-heading {
          width: 100%;
          padding: 30px 5% 10px;
          margin: 0;
          font-size: 28px;
          font-weight: 700;
          color: #222;
        }

        .rectangle-pictures {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          width: 100%;
          padding: 20px 5% 30px;
        }

        .rectangle-pictures a {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          min-height: 260px;
          overflow: hidden;
          border-radius: 10px;
          background: transparent;
        }

        .rectangle-pictures img {
          display: block;
          width: 100%;
          height: 300px;
          object-fit: contain;
          object-position: center;
          transition: transform 0.3s ease;
        }

        .rectangle-pictures a:hover img {
          transform: scale(1.02);
        }

        /* GENERAL SECTIONS */

        .btn {
          display: inline-block;
          background: #8a33fd;
          color: white;
          border: 0;
          padding: 14px 24px;
          border-radius: 7px;
          font-weight: bold;
          margin-top: 15px;
        }

        .section {
          width: 100%;
          padding: 45px 7%;
          margin: 0;
        }

        .section h2 {
          border-left: 6px solid #8a33fd;
          padding-left: 13px;
          font-size: 28px;
          margin: 0 0 25px;
        }

        .products {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 22px;
        }

        .product {
          border: 1px solid #eee;
          border-radius: 12px;
          overflow: hidden;
          position: relative;
          background: white;
        }

        .product img {
          width: 100%;
          height: 260px;
          object-fit: contain;
          background: transparent;
          display: block;
        }

        .product-info {
          padding: 15px;
        }

        .product-info h3 {
          font-size: 16px;
        }

        .price {
          font-weight: bold;
          color: #8a33fd;
        }

        .heart {
          position: absolute;
          right: 12px;
          top: 12px;
          border: 0;
          background: white;
          border-radius: 50%;
          width: 38px;
          height: 38px;
          font-size: 20px;
        }

        .cart-btn {
          width: 100%;
          padding: 11px;
          background: #222;
          color: white;
          border: 0;
          border-radius: 6px;
          margin-top: 10px;
        }

        /* FOUR PICTURES */

        .four-pictures {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
          width: 100%;
        }

        .four-pictures a {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          min-height: 260px;
          overflow: hidden;
          border-radius: 10px;
          background: transparent;
        }

        .four-pictures img {
          display: block;
          width: 100%;
          height: 320px;
          object-fit: contain;
          object-position: center;
          border-radius: 10px;
          transition: transform 0.3s ease;
        }

        .four-pictures img:hover {
          transform: scale(1.02);
        }

        /* BIG SAVING ZONE */

        .big-saving-zone {
          width: 100%;
          padding: 35px 0;
          margin: 0 auto;
        }

        .big-saving-zone h2 {
          width: calc(100% - 40px);
          max-width: 1300px;
          margin: 0 auto 28px;
          font-size: 28px;
          font-weight: 700;
          color: #222;
        }

        .saving-grid {
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          grid-template-rows: 393px 393px;
          gap: 20px;
          width: calc(100% - 40px);
          max-width: 1300px;
          margin: 0 auto;
        }

        .saving-card {
          grid-column: span 2;
          display: block;
          width: 100%;
          height: 393px;
          overflow: hidden;
          border-radius: 8px;
          background: transparent;
        }

        .saving-card:nth-child(1),
        .saving-card:nth-child(2),
        .saving-card:nth-child(3) {
          grid-column: span 2;
        }

        .saving-card:nth-child(4) {
          grid-column: 1 / span 3;
        }

        .saving-card:nth-child(5) {
          grid-column: 4 / span 3;
        }

        .saving-card img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          transition: transform 0.3s ease;
        }

        .saving-card:hover img {
          transform: scale(1.03);
        }

        /* TOP BRANDS DEAL */

        .brand-deal-section {
          width: 1233px;
          max-width: calc(100% - 40px);
          height: 357.17px;
          margin: 35px auto 45px;
          padding: 30px 8% 35px;
          background-image: url("/images/auth/Rectangle 19.png");
          background-size: 100% 100%;
          background-position: center;
          background-repeat: no-repeat;
          border: 1.07px solid #323232 !important;
          box-sizing: border-box;
          border-radius: 15px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .brand-deal-section h2 {
          color: #fff;
          font-size: 60px;
          font-weight: 800;
          line-height: 1.1;
          margin: 0 0 20px;
          padding: 0;
          border: none;
        }

        .brand-deal-subtitle {
          color: #fff;
          font-size: 25px;
          margin: 0 0 45px;
        }

        .brand-deal-subtitle span {
          color: #ffdc00;
          font-weight: 800;
        }

        /* FIVE LOGOS */

        .brand-logos {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 20px;
          width: 100%;
          align-items: center;
        }

        .brand-logo {
          height: 85px;
          width: 100%;
          min-width: 0;
          background: #fff;
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          transition: transform 0.25s ease;
        }

        .brand-logo img {
          display: block;
          width: 100%;
          height: 100%;
          padding: 8px;
          object-fit: contain;
          object-position: center;
        }

        .brand-logo:hover {
          transform: translateY(-5px);
        }

        /* FEEDBACK */

        .feedback-section {
          width: 100%;
          padding: 25px 7%;
          margin: 0;
        }

        .feedback-image {
          display: block;
          width: 100%;
          height: auto;
        }

        /* FOOTER */

        .need-help-section {
          width: 100%;
          background: #3c4242;
          color: #fff;
          padding: 60px 7% 35px;
          margin: 0;
        }

        .footer-container {
          max-width: 1120px;
          margin: 0 auto;
        }

        .footer-top {
          display: grid;
          grid-template-columns: 155px 135px 165px 1fr;
          gap: 28px;
          padding: 0 60px 38px;
        }

        .footer-column {
          min-width: 0;
        }

        .footer-column h3 {
          font-size: 21px;
          font-weight: 700;
          margin: 0 0 30px;
          white-space: nowrap;
          color: #fff;
        }

        .footer-column a {
          display: block;
          color: #fff;
          font-size: 14px;
          margin-bottom: 18px;
          text-decoration: none;
          transition: opacity 0.2s ease;
        }

        .footer-column a:hover {
          opacity: 0.65;
          text-decoration: underline;
        }

        .footer-location a {
          line-height: 1.7;
        }

        /* SOCIAL MEDIA */

        .footer-social {
          display: flex;
          gap: 9px;
          margin-top: 65px;
        }

        .footer-social a {
          width: 32px;
          height: 32px;
          background: #f5f5f5;
          color: #3c4242;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 9px;
          font-size: 16px;
          font-weight: bold;
          margin: 0;
          text-decoration: none;
        }

        .footer-social a:hover {
          background: #8a33fd;
          color: white;
        }

        /* DOWNLOAD APP */

        .download-app {
          margin-top: 78px;
        }

        .download-app h3 {
          font-size: 21px;
          margin-bottom: 25px;
        }

        .app-buttons {
          display: flex;
          align-items: center;
          gap: 15px;
          flex-wrap: nowrap;
        }

        .app-buttons a {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #414747;
          padding: 8px 10px;
          border-radius: 7px;
          color: white;
          margin: 0;
          text-decoration: none;
        }

        .app-buttons a:hover {
          background: #555d5d;
        }

        .app-buttons strong {
          font-size: 15px;
          font-weight: 500;
        }

        .app-buttons small {
          display: block;
          font-size: 9px;
          color: #ddd;
        }

        .app-icon {
          font-size: 27px;
        }

        .footer-divider {
          border: 0;
          border-top: 1px solid #697070;
          margin: 0;
        }

        /* POPULAR CATEGORIES */

        .popular-categories {
          border-bottom: 1px solid #697070;
          padding: 22px 60px;
        }

        .popular-categories summary {
          list-style: none;
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
          font-size: 21px;
          font-weight: 700;
          color: white;
        }

        .popular-categories summary::-webkit-details-marker {
          display: none;
        }

        .popular-arrow {
          font-size: 25px;
          transition: transform 0.2s ease;
        }

        .popular-categories[open] .popular-arrow {
          transform: rotate(180deg);
        }

        .popular-links {
          display: flex;
          flex-wrap: nowrap;
          gap: 20px;
          padding-top: 22px;
        }

        .popular-links a {
          color: white;
          font-size: 14px;
        }

        .popular-links a:hover {
          color: #d5b5ff;
        }

        .footer-copyright {
          text-align: center;
          font-size: 14px;
          font-weight: 600;
          padding-top: 37px;
          color: white;
        }

        /* TABLET */

        @media (max-width: 850px) {
          .nav {
            display: none;
          }

          .products {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .four-pictures,
          .rectangle-pictures {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .fashion-pictures .summer-card {
            height: 450px;
          }

          .saving-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
            grid-template-rows: auto;
          }

          .saving-card {
            grid-column: span 2;
          }

          .saving-card:nth-child(4) {
            grid-column: 1 / span 2;
          }

          .saving-card:nth-child(5) {
            grid-column: 3 / span 2;
          }

          .brand-deal-section {
            width: calc(100% - 40px);
            height: auto;
            min-height: 357px;
            padding: 35px 25px;
          }

          .brand-deal-section h2 {
            font-size: 42px;
          }

          .brand-deal-subtitle {
            font-size: 20px;
            margin-bottom: 35px;
          }

          .brand-logos {
            grid-template-columns: repeat(5, minmax(0, 1fr));
            gap: 12px;
          }

          .brand-logo {
            height: 70px;
          }

          .footer-top {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 35px;
            padding: 0 15px 35px;
          }

          .footer-social {
            margin-top: 30px;
          }

          .download-app {
            margin-top: 30px;
          }

          .popular-categories {
            padding: 22px 15px;
          }
        }

        /* MOBILE */

        @media (max-width: 500px) {
          .header {
            padding: 15px 4%;
          }

          .logo-image {
            width: 120px;
          }

          .search {
            width: 100%;
          }

          .header-icons {
            width: 100%;
            justify-content: flex-end;
            gap: 10px;
          }

          .header-icons a {
            width: 40px;
            height: 40px;
          }

          .section {
            padding: 30px 4%;
          }

          .products {
            gap: 12px;
          }

          .product img {
            height: 190px;
          }

          .four-pictures img {
            height: 220px;
          }

          .summer-collection {
            grid-template-columns: 1fr;
            padding: 20px 4%;
          }

          .fashion-pictures .summer-card {
            height: 300px;
          }

          .rectangle-pictures {
            grid-template-columns: 1fr;
            padding: 15px 4% 25px;
          }

          .rectangle-pictures a {
            min-height: 0;
          }

          .rectangle-pictures img {
            height: 300px;
          }

          .category-heading {
            padding: 25px 4% 8px;
            font-size: 24px;
          }

          .feedback-section {
            padding: 20px 4%;
          }

          .big-saving-zone {
            padding: 25px 4%;
          }

          .big-saving-zone h2 {
            width: 100%;
            font-size: 24px;
            margin-bottom: 20px;
          }

          .saving-grid {
            grid-template-columns: 1fr;
            grid-template-rows: auto;
            gap: 12px;
            width: 100%;
          }

          .saving-card,
          .saving-card:nth-child(1),
          .saving-card:nth-child(2),
          .saving-card:nth-child(3),
          .saving-card:nth-child(4),
          .saving-card:nth-child(5) {
            grid-column: 1;
            width: 100%;
            max-width: 400px;
            height: 393px;
            justify-self: center;
          }

          .brand-deal-section {
            width: calc(100% - 28px);
            height: auto;
            padding: 25px 10px;
            margin: 25px auto;
          }

          .brand-deal-section h2 {
            font-size: 30px;
            margin-bottom: 18px;
          }

          .brand-deal-subtitle {
            font-size: 16px;
            margin-bottom: 25px;
          }

          .brand-logos {
            grid-template-columns: repeat(5, minmax(0, 1fr));
            gap: 5px;
            width: 100%;
          }

          .brand-logo {
            height: 55px;
            min-width: 0;
            border-radius: 8px;
          }

          .brand-logo img {
            padding: 4px;
          }

          .need-help-section {
            padding: 40px 5% 25px;
          }

          .footer-top {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 30px 15px;
            padding: 0 5px 30px;
          }

          .footer-column h3 {
            font-size: 17px;
            margin-bottom: 20px;
          }

          .footer-column a {
            font-size: 12px;
            margin-bottom: 14px;
          }

          .footer-location {
            grid-column: 1 / -1;
          }

          .footer-location a {
            overflow-wrap: anywhere;
          }

          .footer-social {
            margin-top: 25px;
          }

          .download-app {
            margin-top: 25px;
          }

          .download-app h3 {
            font-size: 18px;
          }

          .app-buttons {
            gap: 8px;
          }

          .app-buttons a {
            padding: 7px;
          }

          .app-buttons strong {
            font-size: 12px;
          }

          .popular-categories {
            padding: 20px 5px;
          }

          .popular-categories summary {
            font-size: 17px;
          }

          .popular-arrow img {
            width: 20px;
            height: 20px;
          }

          .footer-copyright {
            font-size: 11px;
            line-height: 1.7;
            padding-top: 25px;
          }
        }
      `}</style>

      {/* HEADER */}

      <header className="header">
        <a href="/" className="logo">
          <img
            src="/images/auth/Logo.png"
            alt="Euphoria Logo"
            className="logo-image"
          />
        </a>

        <nav className="nav">
          <a href="/products">Shop</a>
          <a href="/products?category=Men">Men</a>
          <a href="/products?category=Women">Women</a>
          <a href="/products?category=Kids">Combos</a>
          <a href="/products?category=Joggers">Joggers</a>
        </nav>

        <input
          className="search"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              window.location.href = `/products?search=${encodeURIComponent(search)}`;
            }
          }}
        />

        <div className="header-icons">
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

      {/* 1. MAIN BANNER */}

      <section className="hero">
        <a href="/products" className="hero-banner-link">
          <img
            src="/images/auth/Banner.png"
            alt="Euphoria Summer Collection"
            className="hero-banner"
          />
        </a>
      </section>

      {/* 2. SUMMER COLLECTION */}

      <section className="summer-collection">
        <a href="/products" className="summer-card">
          <img src="/images/auth/High coziness.png" alt="High Coziness" />
        </a>

        <a href="/products" className="summer-card">
          <img src="/images/auth/Breezy Summer Style.png" alt="Breezy Summer Style" />
        </a>
      </section>

      {/* 3. NEW ARRIVALS */}

      <section className="section">
        <h2>New Arrivals</h2>

        <div className="four-pictures">
          <a href="/products">
            <img src="/images/auth/Group 17404.png" alt="New arrival" />
          </a>
          <a href="/products">
            <img src="/images/auth/Group 17405.png" alt="New arrival" />
          </a>
          <a href="/products">
            <img src="/images/auth/Group 17406.png" alt="New arrival" />
          </a>
          <a href="/products">
            <img src="/images/auth/Group 17407.png" alt="New arrival" />
          </a>
        </div>
      </section>

      {/* 4. BIG SAVING ZONE */}

      <section className="big-saving-zone">
        <h2>Big Saving Zone</h2>

        <div className="saving-grid">
          <a href="/products" className="saving-card">
            <img src="/images/auth/Hawaiian Shirts.png" alt="Big Saving Zone" />
          </a>
          <a href="/products" className="saving-card">
            <img src="/images/auth/Printed T-Shirt.png" alt="Printed T-Shirt" />
          </a>
          <a href="/products" className="saving-card">
            <img src="/images/auth/Cargo Joggers.png" alt="Cargo Joggers" />
          </a>
          <a href="/products" className="saving-card">
            <img src="/images/auth/Urban Shirts.png" alt="Urban Shirts" />
          </a>
          <a href="/products" className="saving-card">
            <img src="/images/auth/Oversized T-Shirts.png" alt="Oversized T-Shirts" />
          </a>
        </div>
      </section>

      {/* 5. TWO FASHION PICTURES */}

      <section className="summer-collection fashion-pictures">
        <a href="/products" className="summer-card fashion-card">
          <img
            src="/images/auth/unsplash_bBiuSdck8tU.png"
            alt="Fashion collection"
            className="fashion-background"
          />
          <img
            src="/images/auth/Text.png"
            alt="Fashion text"
            className="fashion-text-overlay"
          />
        </a>

        <a href="/products" className="summer-card">
          <img
            src="/images/auth/bert-b-rhNf6hB41s-unsplash 2.png"
            alt="Fashion collection"
          />
        </a>
      </section>

      {/* 6. CATEGORIES FOR MEN */}

      <h2 className="category-heading">Categories For Men</h2>

      <section className="rectangle-pictures">
        <a href="/products?category=Men">
          <img src="/images/auth/Frame 33.png" alt="Men's fashion category" />
        </a>
        <a href="/products?category=Men">
          <img src="/images/auth/Frame 34.png" alt="Men's fashion category" />
        </a>
        <a href="/products?category=Men">
          <img src="/images/auth/Frame 35.png" alt="Men's fashion category" />
        </a>
        <a href="/products?category=Men">
          <img src="/images/auth/Frame 36.png" alt="Men's fashion category" />
        </a>
      </section>

      <section className="rectangle-pictures">
        <a href="/products?category=Women">
          <img src="/images/auth/Frame 15.png" alt="Women's fashion category" />
        </a>
        <a href="/products?category=Women">
          <img src="/images/auth/Frame 17@3x.png" alt="Women's fashion category" />
        </a>
        <a href="/products?category=Women">
          <img src="/images/auth/Frame 18.png" alt="Women's fashion category" />
        </a>
        <a href="/products?category=Women">
          <img src="/images/auth/Frame 17.png" alt="Women's fashion category" />
        </a>
      </section>

      {/* 7. CATEGORIES FOR WOMEN */}

      <h2 className="category-heading">Categories For Women</h2>

      <section className="rectangle-pictures">
        <a href="/products?category=Women">
          <img src="/images/auth/Frame 41.png" alt="Women's fashion category" />
        </a>
        <a href="/products?category=Women">
          <img src="/images/auth/Frame 42.png" alt="Women's fashion category" />
        </a>
        <a href="/products?category=Women">
          <img src="/images/auth/Frame 43.png" alt="Women's fashion category" />
        </a>
        <a href="/products?category=Women">
          <img src="/images/auth/Frame 44.png" alt="Women's fashion category" />
        </a>
      </section>

      {/* 8. TOP BRANDS DEAL */}

      <section className="brand-deal-section">
        <h2>Top Brands Deal</h2>

        <p className="brand-deal-subtitle">
          Up To <span>60%</span> off on brands
        </p>

        <div className="brand-logos">
          <a href="/products" className="brand-logo">
            <img src="/images/auth/Group 43.png" alt="Brand 1" />
          </a>
          <a href="/products" className="brand-logo">
            <img src="/images/auth/Group 44.png" alt="Brand 2" />
          </a>
          <a href="/products" className="brand-logo">
            <img src="/images/auth/Group 45.png" alt="Brand 3" />
          </a>
          <a href="/products" className="brand-logo">
            <img src="/images/auth/Group 46.png" alt="Brand 4" />
          </a>
          <a href="/products" className="brand-logo">
            <img src="/images/auth/Group 47.png" alt="Brand 5" />
          </a>
        </div>
      </section>

      {/* 9. IN THE LIMELIGHT */}

      <section className="section">
        <h2>In The Limelight</h2>

        <div className="four-pictures">
          <a href="/products">
            <img src="/images/auth/Product40.png" alt="Fashion collection" />
          </a>
          <a href="/products">
            <img src="/images/auth/Product 45.png" alt="Fashion collection" />
          </a>
          <a href="/products">
            <img src="/images/auth/Product (1).png" alt="Fashion collection" />
          </a>
          <a href="/products">
            <img src="/images/auth/Product (2).png" alt="Fashion collection" />
          </a>
        </div>
      </section>

      {/* 10. FEEDBACK */}

      <section className="feedback-section">
        <img
          src="/images/auth/Feedback.png"
          alt="Euphoria Feedback"
          className="feedback-image"
        />
      </section>

      {/* 11. EUPHORIA FOOTER */}

      <footer className="need-help-section">
        <div className="footer-container">
          <div className="footer-top">

            <div className="footer-column">
              <h3>Need Help</h3>
              <a href="/contact-details">Contact Us</a>
              <a href="/my-orders">Track Order</a>
              <a href="/contact-details">Returns & Refunds</a>
              <a href="/contact-details">FAQ's</a>
              <a href="mailto:support@euphoria.in">Career</a>

              <div className="footer-social">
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
                href="https://www.google.com/maps/search/?api=1&query=Eklingpura+Chouraha+Udaipur+India"
                target="_blank"
                rel="noreferrer"
              >
                Eklingpura Chouraha, Ahmedabad Main Road
                <br />
                (NH 8- Near Mahadev Hotel) Udaipur, India- 313002
              </a>

              <div className="download-app">
                <h3>Download The App</h3>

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

          </div>

          <hr className="footer-divider" />

          <details className="popular-categories">
            <summary>
              <span>Popular Categories</span>
              <span className="popular-arrow">
                <img
                  src="/images/auth/Icon.png"
                  alt="Expand Categories"
                />
              </span>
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

        </div>
      </footer>
    </main>
  );
}

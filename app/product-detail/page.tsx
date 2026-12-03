
"use client";

import { useState } from "react";

const similarProducts = [
  {
    name: "White T-Shirt",
    brand: "Priya's Brand",
    price: "$13.00",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
  },
  {
    name: "Dark Green Sweatshirt",
    brand: "Roberto's Brand",
    price: "$127.00",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600",
  },
  {
    name: "Lavender Sweatshirt",
    brand: "Janavi's Brand",
    price: "$133.00",
    image: "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600",
  },
  {
    name: "Urban Jacket with white",
    brand: "Sagar's Brand",
    price: "$79.00",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600",
  },
  {
    name: "Plain White T-Shirt",
    brand: "Jhanvi's Brand",
    price: "$123.00",
    image: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=600",
  },
  {
    name: "Checks Shirt with white",
    brand: "HM's Brand",
    price: "$123.00",
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600",
  },
  {
    name: "One piece black top",
    brand: "Nika's Brand",
    price: "$123.00",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600",
  },
  {
    name: "Denim Blue Shirt",
    brand: "MOMO's Brand",
    price: "$38.00",
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600",
  },
];

const productImages = [
  "/images/auth/Rectangle 13.png",
  "/images/auth/image.png",
  "/images/auth/image (1).png",
];

export default function ProductDetailPage() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("L");
  const [selectedColor, setSelectedColor] = useState("#252525");
  const [activeTab, setActiveTab] = useState("Description");
  const [added, setAdded] = useState(false);
  const [activeSimilar, setActiveSimilar] = useState<number[]>([]);
  const [search, setSearch] = useState("");

  const toggleSimilarWishlist = (index: number) => {
    setActiveSimilar((old) =>
      old.includes(index)
        ? old.filter((item) => item !== index)
        : [...old, index]
    );
  };

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && search.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(search.trim())}`;
    }
  };

  const nextImage = () => {
    setSelectedImage((old) => (old + 1) % productImages.length);
  };

  const previousImage = () => {
    setSelectedImage(
      (old) => (old - 1 + productImages.length) % productImages.length
    );
  };

  return (
    <main className="detail-page">

      {/* HEADER */}

      <header className="detail-header">
        <a href="/" className="products-logo">
          <img
            src="/images/auth/Logo.png"
            alt="Euphoria Logo"
            className="logo-image"
          />
        </a>

        <nav className="detail-nav">
          <a href="/products">Shop</a>
          <a href="/products?category=Men">Men</a>
          <a href="/products?category=Women" className="active">Women</a>
          <a href="/products?category=Kids">Combos</a>
          <a href="/products?category=Joggers">Joggers</a>
        </nav>

        <div className="detail-search">
          <span>⌕</span>
          <input
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleSearch}
          />
        </div>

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

      {/* PRODUCT TOP SECTION */}

      <section className="product-main">

        <div className="product-gallery">

          <div className="thumbnail-list">
            {productImages.map((image, index) => (
              <button
                type="button"
                key={image}
                className={
                  selectedImage === index
                    ? "thumbnail active-thumb"
                    : "thumbnail"
                }
                onClick={() => setSelectedImage(index)}
              >
                <img src={image} alt={`Product view ${index + 1}`} />
              </button>
            ))}

            <button
              type="button"
              className="thumbnail-arrow"
              onClick={previousImage}
              aria-label="Previous image"
            >
              ⌃
            </button>

            <button
              type="button"
              className="thumbnail-arrow"
              onClick={nextImage}
              aria-label="Next image"
            >
              ⌄
            </button>
          </div>

          <div className="main-product-image">
            <img
              src={productImages[selectedImage]}
              alt="Raven Hoodie"
            />
          </div>

        </div>

        {/* PRODUCT INFORMATION */}

        <div className="product-information">

          <div className="breadcrumb">
            <a href="/">Shop</a>
            <span>›</span>
            <a href="/products?category=Women">Women</a>
            <span>›</span>
            <span>Top</span>
          </div>

          <h1>Raven Hoodie With<br />Black colored Design</h1>

          <div className="rating-line">
            <span className="stars">★★★★★</span>
            <span>3.5</span>
            <span className="comment-icon">▤</span>
            <span>120 comment</span>
          </div>

          <div className="size-heading">
            <strong>Select Size</strong>
            <button
              type="button"
              onClick={() => alert("Size Guide: XS, S, M, L, XL")}
            >
              Size Guide <span>➜</span>
            </button>
          </div>

          <div className="size-options">
            {["XS", "S", "M", "L", "XL"].map((size) => (
              <button
                type="button"
                key={size}
                className={selectedSize === size ? "selected-size" : ""}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>

          <div className="color-heading">
            Colours Available
          </div>

          <div className="available-colors">
            {["#252525", "#f2ce43", "#e78eb6", "#a71937"].map((color) => (
              <button
                type="button"
                key={color}
                className={selectedColor === color ? "selected-color" : ""}
                style={{ background: color }}
                onClick={() => setSelectedColor(color)}
                aria-label={`Select color ${color}`}
              />
            ))}
          </div>

          <div className="purchase-row">
            <button
              type="button"
              className="add-cart"
              onClick={() => setAdded(true)}
            >
              🛒 &nbsp; {added ? "Added to Cart ✓" : "Add to cart"}
            </button>

            <button type="button" className="product-price">
              $63.00
            </button>
          </div>

          <div className="purchase-features">
            <div><span>▣</span>Secure payment</div>
            <div><span>♧</span>Size & Fit</div>
            <div><span>♧</span>Free shipping</div>
            <div><span>⇄</span>Free Shipping & Returns</div>
          </div>

        </div>
      </section>

      {/* PRODUCT DESCRIPTION */}

      <section className="description-section">

        <div className="description-left">

          <h2>Product Description</h2>

          <div className="description-tabs">
            {["Description", "User comments", "Question & Answer"].map(
              (tab) => (
                <button
                  type="button"
                  key={tab}
                  className={activeTab === tab ? "active-tab" : ""}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                  {tab === "User comments" && (
                    <span className="tab-count">21</span>
                  )}
                  {tab === "Question & Answer" && (
                    <span className="tab-count dark">4</span>
                  )}
                </button>
              )
            )}
          </div>

          {activeTab === "Description" && (
            <>
              <p className="description-text">
                100% Bio-washed Cotton – makes the fabric extra soft & silky.
                Flexible ribbed crew neck. Precisely stitched with no pilling
                & no fading. Provide all-time comfort. Anytime, anywhere.
                Infinite range of matte-finish HD prints.
              </p>

              <div className="specification-grid">
                <div><small>Fabric</small><strong>Bio-washed Cotton</strong></div>
                <div><small>Pattern</small><strong>Printed</strong></div>
                <div><small>Fit</small><strong>Regular-fit</strong></div>
                <div><small>Neck</small><strong>Round Neck</strong></div>
                <div><small>Sleeve</small><strong>Half-sleeves</strong></div>
                <div><small>Style</small><strong>Casual Wear</strong></div>
              </div>
            </>
          )}

          {activeTab === "User comments" && (
            <div className="tab-content">
              <strong>Customer Reviews</strong>
              <p>Customers love the comfort and soft fabric of this hoodie.</p>
              <p>★★★★★ &nbsp; Great quality and fitting!</p>
            </div>
          )}

          {activeTab === "Question & Answer" && (
            <div className="tab-content">
              <strong>Frequently Asked Questions</strong>
              <p>Q: Is this hoodie comfortable?</p>
              <p>A: Yes, it is made for comfortable everyday wear.</p>
            </div>
          )}

        </div>

        {/* VIDEO PREVIEW */}

        <div className="product-video">
          <img
            src={productImages[0]}
            alt="Raven Hoodie video preview"
          />

          <div className="video-time">1:00 M</div>

          <button
            type="button"
            className="play-button"
            onClick={() => alert("Product video preview")}
          >
            ▶
          </button>

          <div className="video-caption">
            Raven Hoodie with black colored design
          </div>
        </div>

      </section>

      {/* SIMILAR PRODUCTS */}

      <section className="similar-section">

        <h2>Similar Products</h2>

        <div className="similar-grid">
          {similarProducts.map((product, index) => (
            <article className="similar-card" key={index}>

              <div className="similar-image">
                <a href="/product-detail">
                  <img src={product.image} alt={product.name} />
                </a>

                <button
                  type="button"
                  className={`similar-heart ${
                    activeSimilar.includes(index) ? "heart-active" : ""
                  }`}
                  onClick={() => toggleSimilarWishlist(index)}
                  aria-label="Add to wishlist"
                >
                  {activeSimilar.includes(index) ? "♥" : "♡"}
                </button>
              </div>

              <div className="similar-info">
                <div>
                  <strong>{product.name}</strong>
                  <small>{product.brand}</small>
                </div>
                <span>{product.price}</span>
              </div>

            </article>
          ))}
        </div>

      </section>

      {/* EUPHORIA FOOTER */}

      <footer className="detail-footer">

        <div className="footer-container">

          <div className="footer-top">

            {/* NEED HELP */}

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

          {/* POPULAR CATEGORIES */}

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

      {/* COMPLETE CSS */}

      <style jsx global>{`

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: Arial, Helvetica, sans-serif;
          color: #333;
          background: white;
        }

        .detail-page {
          width: 100%;
          background: white;
          overflow: hidden;
        }

        /* HEADER */

        .detail-header {
          min-height: 78px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 7%;
          gap: 25px;
          border-bottom: 1px solid #eee;
          background: white;
        }

        .products-logo {
          display: flex;
          align-items: center;
          flex-shrink: 0;
        }

        .logo-image {
          width: 95px;
          height: auto;
          object-fit: contain;
          display: block;
        }

        .detail-nav {
          display: flex;
          gap: 32px;
          align-items: center;
        }

        .detail-nav a {
          text-decoration: none;
          color: #555;
          font-size: 14px;
          white-space: nowrap;
        }

        .detail-nav .active {
          color: #222;
          font-weight: bold;
        }

        .detail-search {
          display: flex;
          align-items: center;
          background: #f5f5f5;
          padding: 10px;
          border-radius: 6px;
          width: 220px;
          gap: 8px;
          flex-shrink: 0;
        }

        .detail-search span {
          font-size: 19px;
        }

        .detail-search input {
          border: none;
          outline: none;
          background: transparent;
          width: 100%;
          font-size: 12px;
          min-width: 0;
        }

        .header-icons {
          display: flex;
          gap: 12px;
          flex-shrink: 0;
        }

        .header-icons a {
          width: 35px;
          height: 35px;
          background: #f5f5f5;
          display: flex;
          justify-content: center;
          align-items: center;
          text-decoration: none;
          border-radius: 6px;
        }

        .header-icons img {
          width: 20px;
          height: 20px;
          object-fit: contain;
        }

        /* MAIN PRODUCT */

        .product-main {
          display: grid;
          grid-template-columns: 1.15fr 1fr;
          min-height: 650px;
          border-bottom: 1px solid #f1f1f1;
        }

        .product-gallery {
          display: grid;
          grid-template-columns: 115px 1fr;
          min-height: 785px;
          background: #f6f6f6;
          align-items: start;
        }

        .thumbnail-list {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 16px;
        }

        .thumbnail {
          width: 65px;
          height: 75px;
          border: 1px solid transparent;
          border-radius: 8px;
          overflow: hidden;
          cursor: pointer;
          padding: 2px;
          background: white;
          flex-shrink: 0;
        }

        .thumbnail.active-thumb {
          border: 1px solid #444;
        }

        .thumbnail img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 6px;
        }

        .thumbnail-arrow {
          border: none;
          background: transparent;
          cursor: pointer;
          font-size: 19px;
          padding: 5px 12px;
          flex-shrink: 0;
        }

        /* MAIN IMAGE */

        .main-product-image {
          position: relative;
          overflow: hidden;
          background: #ddd;
          width: 520px;
          height: 785px;
          min-width: 0;
          margin: 0 auto;
          opacity: 1;
        }

        .main-product-image > img {
          display: block;
          width: 100%;
          height: 100%;
          min-height: 0;
          max-width: 100%;
          object-fit: contain;
          object-position: center;
        }

        /* PRODUCT INFORMATION */

        .product-information {
          padding: 40px 8% 40px 10%;
          min-width: 0;
        }

        .breadcrumb {
          display: flex;
          gap: 12px;
          color: #888;
          font-size: 13px;
          margin-bottom: 30px;
          flex-wrap: wrap;
        }

        .breadcrumb a {
          color: #777;
          text-decoration: none;
        }

        .product-information h1 {
          font-size: 36px;
          line-height: 1.35;
          margin: 0 0 22px;
          color: #333;
        }

        .rating-line {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 13px;
          color: #777;
          margin-bottom: 35px;
          flex-wrap: wrap;
        }

        .stars {
          color: #eacb42;
          font-size: 23px;
          letter-spacing: 2px;
        }

        .comment-icon {
          font-size: 18px;
          margin-left: 5px;
        }

        .size-heading {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 18px;
          font-size: 14px;
        }

        .size-heading button {
          border: none;
          background: transparent;
          color: #888;
          cursor: pointer;
          font-size: 13px;
        }

        .size-heading button span {
          margin-left: 8px;
        }

        .size-options {
          display: flex;
          gap: 15px;
          margin-bottom: 35px;
          flex-wrap: wrap;
        }

        .size-options button {
          width: 42px;
          height: 42px;
          border: 1px solid #ccc;
          border-radius: 9px;
          background: white;
          cursor: pointer;
          font-size: 13px;
        }

        .size-options button.selected-size {
          background: #333;
          color: white;
          border-color: #333;
        }

        .color-heading {
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 18px;
        }

        .available-colors {
          display: flex;
          gap: 15px;
          margin-bottom: 38px;
        }

        .available-colors button {
          width: 23px;
          height: 23px;
          border-radius: 50%;
          border: 1px solid #ddd;
          cursor: pointer;
        }

        .available-colors button.selected-color {
          outline: 2px solid #444;
          outline-offset: 3px;
        }

        .purchase-row {
          display: flex;
          gap: 20px;
          margin-bottom: 35px;
          flex-wrap: wrap;
        }

        .add-cart {
          min-width: 180px;
          height: 48px;
          background: #8735ed;
          border: none;
          color: white;
          border-radius: 8px;
          font-size: 14px;
          cursor: pointer;
          transition: background .2s ease;
        }

        .add-cart:hover {
          background: #7024d1;
        }

        .product-price {
          min-width: 115px;
          height: 48px;
          background: white;
          border: 1px solid #333;
          border-radius: 8px;
          font-weight: bold;
          font-size: 14px;
        }

        .purchase-features {
          border-top: 1px solid #e7e7e7;
          padding-top: 30px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 25px;
        }

        .purchase-features div {
          display: flex;
          align-items: center;
          gap: 13px;
          font-size: 13px;
        }

        .purchase-features span {
          width: 36px;
          height: 36px;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #f5f5f5;
          border-radius: 50%;
          font-size: 17px;
          flex-shrink: 0;
        }

        /* DESCRIPTION */

        .description-section {
          max-width: 1450px;
          margin: 100px auto 0;
          padding: 0 7%;
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 80px;
          align-items: center;
        }

        .description-left {
          min-width: 0;
        }

        .description-left h2,
        .similar-section h2 {
          font-size: 27px;
          border-left: 5px solid #8b35e8;
          padding-left: 18px;
          margin-bottom: 35px;
        }

        .description-tabs {
          display: flex;
          gap: 30px;
          border-bottom: 1px solid #eee;
          margin-bottom: 25px;
          flex-wrap: wrap;
        }

        .description-tabs button {
          position: relative;
          background: transparent;
          border: none;
          padding: 0 0 15px;
          color: #888;
          font-size: 13px;
          cursor: pointer;
        }

        .description-tabs button.active-tab {
          color: #333;
          border-bottom: 2px solid #333;
        }

        .tab-count {
          display: inline-flex;
          background: #8b35e8;
          color: white;
          font-size: 9px;
          padding: 3px 5px;
          border-radius: 4px;
          margin-left: 6px;
        }

        .tab-count.dark {
          background: #444;
        }

        .description-text {
          font-size: 13px;
          color: #888;
          line-height: 1.9;
          margin-bottom: 25px;
        }

        .specification-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          background: #fafafa;
          border-radius: 12px;
          overflow: hidden;
        }

        .specification-grid div {
          padding: 22px;
          border-right: 1px solid #eee;
          border-bottom: 1px solid #eee;
          display: flex;
          flex-direction: column;
          gap: 10px;
          min-width: 0;
        }

        .specification-grid small {
          color: #999;
          font-size: 12px;
        }

        .specification-grid strong {
          font-size: 13px;
          font-weight: 500;
        }

        .tab-content {
          padding: 20px;
          background: #fafafa;
          border-radius: 8px;
          font-size: 13px;
          line-height: 1.8;
        }

        .product-video {
          position: relative;
          height: 350px;
          overflow: hidden;
          border-radius: 12px;
          background: #aaa;
        }

        .product-video > img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: .65;
        }

        .video-time {
          position: absolute;
          top: 25px;
          right: 25px;
          color: white;
          font-size: 13px;
        }

        .play-button {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          width: 55px;
          height: 55px;
          border: none;
          background: white;
          color: #333;
          border-radius: 50%;
          font-size: 21px;
          cursor: pointer;
        }

        .video-caption {
          position: absolute;
          bottom: 25px;
          left: 15px;
          right: 15px;
          text-align: center;
          color: white;
          font-size: 14px;
          font-weight: bold;
        }

        /* SIMILAR PRODUCTS */

        .similar-section {
          max-width: 1450px;
          margin: 100px auto 110px;
          padding: 0 7%;
        }

        .similar-section h2 {
          margin-bottom: 35px;
        }

        .similar-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 40px 25px;
        }

        .similar-card {
          min-width: 0;
        }

        .similar-image {
          position: relative;
          height: 330px;
          border-radius: 10px;
          overflow: hidden;
          background: #f5f5f5;
        }

        .similar-image > a {
          display: block;
          width: 100%;
          height: 100%;
        }

        .similar-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform .3s ease;
        }

        .similar-image:hover img {
          transform: scale(1.04);
        }

        .similar-heart {
          position: absolute;
          top: 13px;
          right: 13px;
          width: 33px;
          height: 33px;
          border: none;
          border-radius: 50%;
          background: white;
          font-size: 20px;
          cursor: pointer;
        }

        .heart-active {
          color: #e63e70 !important;
        }

        .similar-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          padding-top: 15px;
        }

        .similar-info div {
          display: flex;
          flex-direction: column;
          gap: 6px;
          min-width: 0;
        }

        .similar-info strong {
          font-size: 13px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .similar-info small {
          font-size: 11px;
          color: #999;
        }

        .similar-info > span {
          flex-shrink: 0;
          background: #f5f5f5;
          padding: 8px;
          border-radius: 6px;
          font-size: 12px;
        }

        /* FOOTER - DARK GREY */

        .detail-footer {
          width: 100%;
          background: #3c4242;
          color: #ffffff;
          padding: 65px 8% 30px;
        }

        .footer-container {
          max-width: 1250px;
          margin: auto;
        }

        .footer-top {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr 2fr;
          gap: 50px;
          padding-bottom: 45px;
        }

        .footer-column {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 18px;
          min-width: 0;
        }

        .footer-column h3,
        .download-app h3 {
          color: #ffffff;
          font-size: 19px;
          font-weight: 600;
          margin: 0 0 12px;
        }

        .footer-column > a {
          color: #eeeeee;
          font-size: 13px;
          text-decoration: none;
          line-height: 1.7;
          transition: color .2s ease;
        }

        .footer-column > a:hover,
        .popular-links a:hover {
          color: #f2ce43;
        }

        .footer-social {
          display: flex;
          gap: 10px;
          margin-top: 40px;
        }

        .footer-social a {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .footer-social img {
          width: 30px;
          height: 30px;
          object-fit: contain;
        }

        .footer-location {
          min-width: 0;
        }

        .download-app {
          margin-top: 25px;
        }

        .download-app h3 {
          margin-bottom: 18px;
        }

        .app-buttons {
          display: flex;
          gap: 15px;
          align-items: center;
          flex-wrap: wrap;
        }

        .app-buttons img {
          width: 140px;
          height: 45px;
          object-fit: contain;
        }

        .footer-divider {
          border: none;
          border-top: 1px solid #697070;
          margin: 0;
        }

        .popular-categories {
          border-bottom: 1px solid #697070;
          padding: 20px 0;
        }

        .popular-categories summary {
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
          color: #ffffff;
          font-size: 18px;
          font-weight: bold;
          list-style: none;
        }

        .popular-categories summary::-webkit-details-marker {
          display: none;
        }

        .popular-arrow img {
          width: 20px;
          height: 20px;
          object-fit: contain;
          transition: transform .2s ease;
        }

        .popular-categories[open] .popular-arrow img {
          transform: rotate(180deg);
        }

        .popular-links {
          display: flex;
          flex-wrap: wrap;
          gap: 25px;
          padding-top: 25px;
        }

        .popular-links a {
          color: #eeeeee;
          text-decoration: none;
          font-size: 13px;
          transition: color .2s ease;
        }

        .footer-copyright {
          color: #eeeeee;
          text-align: center;
          padding-top: 30px;
          font-size: 13px;
        }

        /* RESPONSIVE */

        @media (max-width: 1050px) {

          .detail-header {
            padding: 0 3%;
            gap: 15px;
          }

          .detail-nav {
            gap: 16px;
          }

          .detail-search {
            width: 160px;
          }

          .product-information {
            padding: 35px 5%;
          }

          .product-information h1 {
            font-size: 29px;
          }

          .similar-image {
            height: 260px;
          }

          .main-product-image {
            width: 100%;
            max-width: 520px;
          }

          .footer-top {
            gap: 25px;
          }
        }

        @media (max-width: 750px) {

          .detail-header {
            height: auto;
            padding: 15px 4%;
            flex-wrap: wrap;
          }

          .logo-image {
            width: 85px;
          }

          .detail-nav {
            order: 3;
            width: 100%;
            justify-content: space-between;
            gap: 8px;
          }

          .detail-nav a {
            font-size: 12px;
          }

          .detail-search {
            width: 130px;
          }

          .product-main {
            grid-template-columns: 1fr;
          }

          .product-gallery {
            grid-template-columns: 75px minmax(0, 1fr);
            min-height: 0;
            align-items: start;
          }

          .main-product-image {
            width: 100%;
            max-width: 520px;
            height: auto;
            aspect-ratio: 520 / 785;
          }

          .main-product-image > img {
            width: 100%;
            height: 100%;
            min-height: 0;
            object-fit: contain;
          }

          .thumbnail {
            width: 55px;
            height: 65px;
          }

          .product-information {
            padding: 35px 6%;
          }

          .description-section {
            grid-template-columns: 1fr;
            gap: 40px;
            margin-top: 60px;
          }

          .product-video {
            height: 300px;
          }

          .similar-section {
            margin-top: 70px;
          }

          .similar-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 30px 15px;
          }

          .similar-image {
            height: 250px;
          }

          .detail-footer {
            padding: 40px 6% 25px;
          }

          .footer-top {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 30px;
          }
        }

        @media (max-width: 420px) {

          .product-gallery {
            min-height: 0;
            grid-template-columns: 60px minmax(0, 1fr);
          }

          .main-product-image {
            width: 100%;
            height: auto;
            aspect-ratio: 520 / 785;
          }

          .main-product-image > img {
            min-height: 0;
            height: 100%;
          }

          .thumbnail {
            width: 45px;
            height: 55px;
          }

          .product-information h1 {
            font-size: 25px;
          }

          .purchase-row {
            gap: 10px;
          }

          .add-cart {
            min-width: 0;
            flex: 1;
          }

          .product-price {
            min-width: 95px;
          }

          .description-section {
            padding: 0 5%;
          }

          .description-tabs {
            gap: 12px;
          }

          .description-tabs button {
            font-size: 11px;
          }

          .specification-grid div {
            padding: 13px 9px;
          }

          .specification-grid strong {
            font-size: 10px;
          }

          .similar-image {
            height: 190px;
          }

          .similar-info strong {
            font-size: 11px;
          }

          .similar-info > span {
            font-size: 10px;
          }

          .footer-top {
            gap: 30px 15px;
          }

          .app-buttons {
            flex-wrap: wrap;
          }

          .app-buttons img {
            width: 115px;
          }

          .footer-copyright {
            font-size: 11px;
            line-height: 1.6;
          }
        }

      `}</style>

    </main>
  );
}

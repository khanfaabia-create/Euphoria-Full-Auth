
"use client";

import { useEffect, useMemo, useState } from "react";

const galleryImages = [
  "/images/auth/Rectangle 25.png",
  "/images/auth/Rectangle 25 (1).png",
  "/images/auth/Rectangle 25 (2).png",
  "/images/auth/Rectangle 25 (3).png",
  "/images/auth/Rectangle 25 (4).png",
  "/images/auth/Rectangle 25 (5).png",
  "/images/auth/Rectangle 25 (6).png",
  "/images/auth/Rectangle 25 (7).png",
  "/images/auth/Rectangle 25 (8).png",
  "/images/auth/Rectangle 25 (9).png",
  "/images/auth/Rectangle 25 (10).png",
  "/images/auth/Rectangle 25 (11).png",
];

const colors = [
  { name: "Purple", value: "#8534d6" },
  { name: "Black", value: "#252525" },
  { name: "Red", value: "#ef493e" },
  { name: "Orange", value: "#f47735" },
  { name: "Navy", value: "#3158e8" },
  { name: "White", value: "#ffffff" },
  { name: "Brown", value: "#b87848" },
  { name: "Green", value: "#45b65a" },
  { name: "Yellow", value: "#ffca53" },
  { name: "Grey", value: "#d5d5d5" },
  { name: "Pink", value: "#e5a5c3" },
  { name: "Blue", value: "#39d3e5" },
];

const sizes = ["XXS", "XL", "XS", "S", "M", "L", "2XL", "3XL", "4XL"];

const priceRows = [
  ["Black Sweatshirt with ....", "$123.00", "Jhanvi’s Brand"],
  ["White T-shirt", "$11.00", "Helen’s Brand"],
  ["Levender Hoodie with ....", "$119.00", "Nike’s Brand"],
  ["Leaves Pattern White...", "$77.00", "paypal’s Brand"],
  ["White Graphic Crop Top", "$29.00", "woden’s Brand"],
  ["Black Shorts", "$37.00", "MM’s Brand"],
  ["Barboreal Gray Sweats...", "$77.00", "Priya’s Brand"],
  ["Yellow Sweatshirt", "$29.00", "woden’s Brand"],
  ["Flower Pattern Black C...", "$37.00", "MM’s Brand"],
  ["I Don’t Graphic T-shirt", "$77.00", "Nisargi’s Brand"],
  ["Blue Flower Print Crop ....", "$29.00", "Mellon’s Brand"],
  ["line Pattern Black H...", "$37.00", "AS’s Brand"],
];

const products = galleryImages.map((image, index) => ({
  id: index + 1,
  image,
  name: priceRows[index][0],
  price: Number(priceRows[index][1].replace(/[^\d.]/g, "")),
  brand: priceRows[index][2],
  color: colors[index].name,
  size: sizes[index % sizes.length],
  category: index >= 6 ? "Joggers" : "Tops",
  dressStyle: index % 2 === 0 ? "Casual" : "Classic",
}));

export default function ProductsClient() {
  const [search, setSearch] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedStyle, setSelectedStyle] = useState("");
  const [maxPrice, setMaxPrice] = useState(150);
  const [likedImages, setLikedImages] = useState<number[]>([]);
  const [showAllDescription, setShowAllDescription] = useState(false);
  const [sortBy, setSortBy] = useState("New");

  const [expanded, setExpanded] = useState({
    price: true,
    colors: true,
    size: true,
    dress: true,
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem("euphoria-wishlist");

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          setLikedImages(
            parsed.filter((id) => typeof id === "number")
          );
        }
      }
    } catch {
      setLikedImages([]);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        "euphoria-wishlist",
        JSON.stringify(likedImages)
      );
    } catch {
      // Storage may be unavailable.
    }
  }, [likedImages]);

  const toggleLike = (id: number) => {
    setLikedImages((old) =>
      old.includes(id)
        ? old.filter((item) => item !== id)
        : [...old, id]
    );
  };

  const toggleSection = (section: keyof typeof expanded) => {
    setExpanded((old) => ({
      ...old,
      [section]: !old[section],
    }));
  };

  const clearFilters = () => {
    setSelectedColor("");
    setSelectedSize("");
    setSelectedCategory("");
    setSelectedStyle("");
    setMaxPrice(150);
    setSearch("");
  };

  const filteredProducts = useMemo(() => {
    const result = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.brand.toLowerCase().includes(search.toLowerCase());

      const matchesColor =
        !selectedColor || product.color === selectedColor;

      const matchesSize =
        !selectedSize || product.size === selectedSize;

      const matchesCategory =
        !selectedCategory || product.category === selectedCategory;

      const matchesStyle =
        !selectedStyle || product.dressStyle === selectedStyle;

      const matchesPrice = product.price <= maxPrice;

      return (
        matchesSearch &&
        matchesColor &&
        matchesSize &&
        matchesCategory &&
        matchesStyle &&
        matchesPrice
      );
    });

    if (sortBy === "Recommended") {
      return [...result].sort((a, b) => a.id - b.id);
    }

    return result;
  }, [
    search,
    selectedColor,
    selectedSize,
    selectedCategory,
    selectedStyle,
    maxPrice,
    sortBy,
  ]);

  return (
    <main className="products-page">
      {/* HEADER */}
      <header className="products-header">
        <a href="/" className="products-logo">
          <img
            src="/images/auth/Logo.png"
            alt="Euphoria Logo"
            className="logo-image"
          />
        </a>

        <nav className="products-nav">
          <a href="/products">Shop</a>
          <a href="/products?category=Men">Men</a>
          <a href="/products?category=Women" className="active">
            Women
          </a>
          <a href="/products?category=Kids">Combos</a>
          <a href="/products?category=Joggers">Joggers</a>
        </nav>

        <div className="products-search">
          <span>⌕</span>
          <input
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {search && (
            <button
              onClick={() => setSearch("")}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>

        <div className="header-icons">
          <a href="/wishlist" title="Wishlist">
            <img src="/images/auth/Component 1.png" alt="Wishlist" />
            {likedImages.length > 0 && (
              <span className="wishlist-count">
                {likedImages.length}
              </span>
            )}
          </a>

          <a href="/login" title="Account">
            <img src="/images/auth/Component 2.png" alt="Account" />
          </a>

          <a href="/cart" title="Cart">
            <img src="/images/auth/Component 3.png" alt="Cart" />
          </a>
        </div>
      </header>

      {/* BREADCRUMB */}
      <div className="breadcrumb">
        <a href="/">Home</a>
        <span>›</span>
        <a href="/products?category=Women">Women</a>
        <span>›</span>
        <span>Clothing</span>
      </div>

      {/* MAIN AREA */}
      <div className="products-layout">
        {/* FILTER SIDEBAR */}
        <aside className="filter-sidebar">
          <div className="filter-heading">
            <span>Filter</span>
            <span>☷</span>
          </div>

          <div className="category-list">
            <button onClick={() => setSelectedCategory("")}>
              All Clothing <span>›</span>
            </button>

            <button onClick={() => setSelectedCategory("Tops")}>
              Printed T-Shirts <span>›</span>
            </button>

            <button onClick={() => setSelectedCategory("Tops")}>
              Plain T-Shirts <span>›</span>
            </button>

            <button onClick={() => setSelectedCategory("Tops")}>
              Kurti <span>›</span>
            </button>

            <button onClick={() => setSelectedCategory("Tops")}>
              Boxers <span>›</span>
            </button>

            <button onClick={() => setSelectedCategory("Tops")}>
              Full Sleeve T-Shirts <span>›</span>
            </button>

            <button onClick={() => setSelectedCategory("Joggers")}>
              Joggers <span>›</span>
            </button>

            <button onClick={() => setSelectedCategory("Joggers")}>
              Payjamas <span>›</span>
            </button>

            <button onClick={() => setSelectedCategory("Joggers")}>
              Jeans <span>›</span>
            </button>
          </div>

          {/* PRICE */}
          <section className="filter-section">
            <div
              className="filter-title"
              onClick={() => toggleSection("price")}
            >
              Price
              <span>{expanded.price ? "⌃" : "⌄"}</span>
            </div>

            {expanded.price && (
              <div className="price-filter">
                <input
                  type="range"
                  min="0"
                  max="150"
                  step="1"
                  value={maxPrice}
                  onChange={(e) =>
                    setMaxPrice(Number(e.target.value))
                  }
                />

                <div className="price-values">
                  <span>$0</span>
                  <span>${maxPrice}</span>
                </div>
              </div>
            )}
          </section>

          {/* COLORS */}
          <section className="filter-section">
            <div
              className="filter-title"
              onClick={() => toggleSection("colors")}
            >
              Colors
              <span>{expanded.colors ? "⌃" : "⌄"}</span>
            </div>

            {expanded.colors && (
              <div className="color-grid">
                {colors.map((color) => (
                  <button
                    key={color.name}
                    className={`color-option ${
                      selectedColor === color.name ? "selected" : ""
                    }`}
                    onClick={() =>
                      setSelectedColor(
                        selectedColor === color.name ? "" : color.name
                      )
                    }
                  >
                    <span
                      className="color-circle"
                      style={{ background: color.value }}
                    />
                    <small>{color.name}</small>
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* SIZE */}
          <section className="filter-section">
            <div
              className="filter-title"
              onClick={() => toggleSection("size")}
            >
              Size
              <span>{expanded.size ? "⌃" : "⌄"}</span>
            </div>

            {expanded.size && (
              <div className="size-grid">
                {sizes.map((size) => (
                  <button
                    key={size}
                    className={
                      selectedSize === size ? "size-active" : ""
                    }
                    onClick={() =>
                      setSelectedSize(
                        selectedSize === size ? "" : size
                      )
                    }
                  >
                    {size}
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* DRESS STYLE */}
          <section className="filter-section">
            <div
              className="filter-title"
              onClick={() => toggleSection("dress")}
            >
              Dress Style
              <span>{expanded.dress ? "⌃" : "⌄"}</span>
            </div>

            {expanded.dress && (
              <div className="dress-list">
                {[
                  "Classic",
                  "Casual",
                  "Business",
                  "Sport",
                  "Elegant",
                  "Formal evening",
                ].map((item) => (
                  <button
                    key={item}
                    className={
                      selectedStyle === item ? "selected-style" : ""
                    }
                    onClick={() =>
                      setSelectedStyle(
                        selectedStyle === item ? "" : item
                      )
                    }
                  >
                    {item} <span>›</span>
                  </button>
                ))}
              </div>
            )}
          </section>

          <button className="clear-filter" onClick={clearFilters}>
            Clear All Filters
          </button>
        </aside>

        {/* PRODUCTS CONTENT */}
        <section className="products-content">

          {/* WOMEN'S CLOTHING / NEW / RECOMMENDED */}
          <div className="products-title-row">
            <h2 className="products-heading">
              Women’s Clothing
            </h2>

            <div className="products-title-options">
              <button
                type="button"
                className={`title-option ${
                  sortBy === "New" ? "active" : ""
                }`}
                onClick={() => setSortBy("New")}
              >
                New
              </button>

              <button
                type="button"
                className={`title-option ${
                  sortBy === "Recommended" ? "active" : ""
                }`}
                onClick={() => setSortBy("Recommended")}
              >
                Recommended
              </button>
            </div>
          </div>

          {/* 12 PRODUCT GALLERY */}
          {filteredProducts.length > 0 ? (
            <div className="women-picture-gallery">
              {filteredProducts.map((product) => (
                <article className="women-product" key={product.id}>
                  <div className="women-picture-card">
                    <a
                      href="/product-detail"
                      className="product-image-link"
                      aria-label={`View ${product.name}`}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                      />
                    </a>

                    <button
                      type="button"
                      className={`picture-heart ${
                        likedImages.includes(product.id) ? "liked" : ""
                      }`}
                      onClick={() => toggleLike(product.id)}
                      aria-label={
                        likedImages.includes(product.id)
                          ? "Remove from wishlist"
                          : "Add to wishlist"
                      }
                      aria-pressed={likedImages.includes(product.id)}
                    >
                      {likedImages.includes(product.id) ? "♥" : "♡"}
                    </button>
                  </div>

                  <div className="product-info">
                    <div className="product-name">
                      {product.name}
                    </div>

                    <div className="product-bottom">
                      <span className="product-brand">
                        {product.brand}
                      </span>

                      <span className="product-price">
                        ${product.price.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="no-products">
              <div className="no-products-icon">⌕</div>
              <h2>No Products Found</h2>
              <p>Try changing your search or filters.</p>
              <button onClick={clearFilters}>
                Clear All Filters
              </button>
            </div>
          )}
        </section>
      </div>

      {/* SEO DESCRIPTION */}
      <section className="women-description">
        <h2>Clothing for Women Online in India</h2>

        <p className="description-intro">
          Reexplore Women's Clothing Collection Online at Euphoria
        </p>

        <p>
          Women's Clothing – Are you searching for the best website to buy
          Clothing for Women online in India? Well, you are at the correct
          place and most stylish women's clothing online here. From trendy
          Casual Women Wear to shopping to premium and quality collections,
          Euphoria has a closet of Women's Collection covered with the latest
          and best designs of Women's Clothing Online.
        </p>

        <p>
          Our collection of clothes for women will make you the trendsetter
          with an iconic resemblance of choice in Western Wear.
        </p>

        <h3>
          One-Stop Destination to Shop Every Clothing for Women: Euphoria
        </h3>

        <p>
          Today, Clothing for Women is gaining more popularity above all.
          This is because gone are the days when women were used to carry
          uncomfortable fashion. Today, it only looks great when she is in
          Casual Women's Wear which is comfortable but Connecting style.
          Euphoria has a big range of Stylish Women's Clothing that would
          make her feel more and more beautiful.
        </p>

        {showAllDescription && (
          <p>
            Our collection of clothes for women will make you the trendsetter
            with an iconic resemblance of choice in Women's Wear. It is quite
            evident to say that there are very few Women's Clothing online
            stores where you can buy Western Wear for Women comprising the
            premium material and elegant design that you are always looking for.
          </p>
        )}

        <button
          className="see-more"
          onClick={() =>
            setShowAllDescription(!showAllDescription)
          }
        >
          {showAllDescription ? "See Less" : "See More"}
        </button>
      </section>

      {/* PRICE TABLE */}
      <section className="best-price-section">
        <h2>Buy Women's Clothing Online at the Best Price</h2>

        <div className="price-table">
          <div className="table-heading">
            <strong>Women's Clothing</strong>
            <strong>Best Price</strong>
          </div>

          {priceRows.map(([name, price], index) => (
            <div className="table-row" key={index}>
              <span>{name}</span>
              <span>{price}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="products-footer">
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

      <style jsx global>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: Arial, Helvetica, sans-serif;
          color: #292929;
          background: #fff;
        }

        .products-page {
          width: 100%;
          min-height: 100vh;
          background: #fff;
        }

        /* HEADER */
        .products-header {
          min-height: 78px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 7%;
          border-bottom: 1px solid #ededed;
          gap: 25px;
          background: #fff;
        }

        .products-logo {
          display: flex;
          align-items: center;
          text-decoration: none;
        }

        .logo-image {
          width: 100px;
          height: auto;
          object-fit: contain;
        }

        .products-nav {
          display: flex;
          align-items: center;
          gap: 34px;
        }

        .products-nav a {
          color: #555;
          text-decoration: none;
          font-size: 14px;
        }

        .products-nav a.active {
          color: #111;
          font-weight: bold;
        }

        .products-search {
          height: 37px;
          width: 225px;
          display: flex;
          align-items: center;
          padding: 0 12px;
          background: #f5f5f5;
          border-radius: 7px;
          gap: 8px;
        }

        .products-search span {
          font-size: 20px;
          color: #777;
        }

        .products-search input {
          border: none;
          outline: none;
          width: 100%;
          background: transparent;
          font-size: 12px;
        }

        .products-search button {
          border: none;
          background: transparent;
          cursor: pointer;
          font-size: 20px;
          color: #555;
        }

        .header-icons {
          display: flex;
          gap: 12px;
        }

        .header-icons a {
          width: 36px;
          height: 36px;
          background: #f5f5f5;
          border-radius: 6px;
          display: flex;
          justify-content: center;
          align-items: center;
          text-decoration: none;
          position: relative;
        }

        .header-icons img {
          width: 22px;
          height: 22px;
          object-fit: contain;
        }

        .wishlist-count {
          position: absolute;
          top: -7px;
          right: -7px;
          width: 17px;
          height: 17px;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #ed174c;
          color: white;
          border-radius: 50%;
          font-size: 10px;
        }

        /* BREADCRUMB */
        .breadcrumb {
          max-width: 1440px;
          margin: auto;
          padding: 20px 7%;
          display: flex;
          gap: 12px;
          color: #777;
          font-size: 13px;
        }

        .breadcrumb a {
          text-decoration: none;
          color: #777;
        }

        /* MAIN LAYOUT */
        .products-layout {
          max-width: 1440px;
          margin: auto;
          display: grid;
          grid-template-columns: 295px minmax(0, 1fr);
          gap: 45px;
          padding: 0 7%;
        }

        .filter-sidebar {
          border-left: 1px solid #ededed;
          border-right: 1px solid #ededed;
          border-bottom: 1px solid #ededed;
          align-self: start;
        }

        .filter-heading {
          height: 57px;
          border-bottom: 1px solid #ededed;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 22px;
          font-size: 15px;
          font-weight: bold;
        }

        .category-list {
          padding: 22px;
          border-bottom: 1px solid #ededed;
        }

        .category-list button,
        .dress-list button {
          display: flex;
          justify-content: space-between;
          width: 100%;
          padding: 7px 0;
          border: none;
          background: transparent;
          color: #777;
          font-size: 13px;
          cursor: pointer;
          text-align: left;
        }

        .category-list button:hover,
        .dress-list button:hover {
          color: #8b35e8;
        }

        .category-list button span,
        .dress-list button span {
          font-size: 18px;
          color: #777;
        }

        .filter-section {
          border-bottom: 1px solid #ededed;
          padding: 20px 22px;
        }

        .filter-title {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 15px;
          cursor: pointer;
          font-weight: 500;
        }

        .filter-title span {
          font-size: 18px;
        }

        /* PRICE */
        .price-filter {
          padding-top: 25px;
        }

        .price-filter input {
          width: 100%;
          accent-color: #8a35e8;
          cursor: pointer;
        }

        .price-values {
          display: flex;
          justify-content: space-between;
          margin-top: 12px;
        }

        .price-values span {
          border: 1px solid #dedede;
          border-radius: 7px;
          padding: 7px 16px;
          font-size: 12px;
        }

        /* COLORS */
        .color-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 15px 5px;
          padding-top: 22px;
        }

        .color-option {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 7px;
          border: none;
          background: transparent;
          cursor: pointer;
        }

        .color-circle {
          width: 35px;
          height: 35px;
          border-radius: 11px;
          border: 1px solid #ddd;
        }

        .color-option.selected .color-circle {
          outline: 3px solid #8b36e8;
          outline-offset: 3px;
        }

        .color-option small {
          font-size: 11px;
          color: #666;
        }

        /* SIZE */
        .size-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
          padding-top: 22px;
        }

        .size-grid button {
          height: 34px;
          background: #fff;
          border: 1px solid #dedede;
          border-radius: 5px;
          font-size: 12px;
          cursor: pointer;
        }

        .size-grid button.size-active {
          background: #8b35e8;
          color: white;
          border-color: #8b35e8;
        }

        .dress-list {
          padding-top: 15px;
        }

        .dress-list button.selected-style {
          color: #8b35e8;
          font-weight: bold;
        }

        .clear-filter {
          margin: 17px 20px;
          padding: 10px 15px;
          background: #8b35e8;
          color: white;
          border: none;
          border-radius: 5px;
          cursor: pointer;
        }

        .clear-filter:hover,
        .no-products button:hover {
          background: #7024c5;
        }

        /* PRODUCTS CONTENT */
        .products-content {
          min-width: 0;
          padding-top: 20px;
        }

        /* WOMEN'S CLOTHING HEADING */
        .products-title-row {
          width: 895px;
          max-width: 100%;
          height: 26px;
          margin: 0 0 22px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          opacity: 1;
        }

        .products-heading {
          margin: 0;
          padding: 0;
          font-size: 18px;
          line-height: 26px;
          font-weight: 600;
          color: #3c4242;
          white-space: nowrap;
        }

        .products-title-options {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 25px;
          height: 26px;
        }

        .title-option {
          border: none;
          background: transparent;
          color: #8a8989;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          padding: 0;
          white-space: nowrap;
          transition: color .2s ease;
        }

        .title-option.active {
          color: #3c4242;
          font-weight: 700;
        }

        .title-option:hover {
          color: #8b35e8;
        }

        /* GALLERY */
        .women-picture-gallery {
          width: 100%;
          display: grid;
          grid-template-columns: repeat(3, 282px);
          gap: 25px 18px;
          margin-bottom: 35px;
          align-items: start;
        }

        .women-product {
          width: 282px;
          min-width: 0;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .women-picture-card {
          width: 282px;
          height: 441px;
          position: relative;
          isolation: isolate;
          overflow: hidden;
          border-radius: 8px;
          background: #fff;
          flex-shrink: 0;
        }

        .product-image-link {
          display: block;
          position: relative;
          z-index: 1;
          width: 100%;
          height: 100%;
        }

        .women-picture-card img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: contain;
          background: #fff;
          border-radius: 8px;
          transition: transform .3s ease;
        }

        .women-picture-card:hover .product-image-link img {
          transform: scale(1.04);
        }

        /* HEART ICON */
        .women-picture-card .picture-heart {
          position: absolute !important;
          top: 55.73px !important;
          left: 228.95px !important;
          right: auto !important;
          bottom: auto !important;
          width: 32.36px !important;
          height: 32.36px !important;
          display: flex !important;
          justify-content: center !important;
          align-items: center !important;
          border: none !important;
          border-radius: 50% !important;
          background: #fff !important;
          color: #777 !important;
          font-size: 23px !important;
          line-height: 1 !important;
          cursor: pointer;
          z-index: 20 !important;
          box-shadow: 0 2px 8px rgba(0,0,0,.15);
          padding: 0 !important;
          margin: 0 !important;
        }

        .women-picture-card .picture-heart.liked {
          color: #ed174c !important;
        }

        .women-picture-card .picture-heart:hover {
          transform: scale(1.12);
        }

        /* PRODUCT DETAILS */
        .product-info {
          width: 281.3846px;
          max-width: 100%;
          height: 41px;
          min-height: 41px;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 0;
          opacity: 1;
          box-sizing: border-box;
          overflow: hidden;
          flex-shrink: 0;
        }

        .product-name {
          width: 100%;
          height: 18px;
          min-height: 18px;
          margin: 0;
          padding: 0;
          font-size: 13px;
          font-weight: 700;
          line-height: 18px;
          color: #333;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .product-bottom {
          width: 100%;
          height: 17px;
          min-height: 17px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          margin: 0;
          padding: 0;
        }

        .product-price {
          font-size: 14px;
          font-weight: 700;
          line-height: 17px;
          color: #292929;
          white-space: nowrap;
        }

        .product-brand {
          font-size: 11px;
          line-height: 17px;
          color: #888;
          white-space: nowrap;
        }

        /* NO PRODUCTS */
        .no-products {
          text-align: center;
          padding: 80px 20px;
          border: 1px solid #eee;
          border-radius: 10px;
          margin-bottom: 35px;
        }

        .no-products-icon {
          font-size: 45px;
          color: #8b35e8;
        }

        .no-products h2 {
          font-size: 21px;
        }

        .no-products p {
          color: #777;
          font-size: 13px;
        }

        .no-products button {
          margin-top: 15px;
          padding: 11px 20px;
          background: #8b35e8;
          color: white;
          border: none;
          border-radius: 5px;
          cursor: pointer;
        }

        /* DESCRIPTION */
        .women-description,
        .best-price-section {
          max-width: 1230px;
          margin: 100px auto 0;
          padding: 0 20px;
        }

        .women-description h2,
        .best-price-section h2 {
          font-size: 23px;
          border-left: 5px solid #8b35e8;
          padding-left: 15px;
          margin-bottom: 25px;
        }

        .women-description p {
          color: #777;
          font-size: 14px;
          line-height: 1.9;
          margin: 15px 18px;
        }

        .women-description .description-intro {
          font-size: 16px;
          font-weight: 500;
        }

        .women-description h3 {
          margin: 20px 18px;
          font-size: 15px;
        }

        .see-more {
          margin: 10px 18px;
          padding: 0;
          border: none;
          background: transparent;
          color: #333;
          font-weight: bold;
          cursor: pointer;
          font-size: 14px;
        }

        /* PRICE TABLE */
        .best-price-section {
          margin-top: 100px;
          margin-bottom: 90px;
        }

        .price-table {
          background: #fafafa;
          border-radius: 12px;
          overflow: hidden;
          margin: 35px 18px 0;
        }

        .table-heading,
        .table-row {
          display: grid;
          grid-template-columns: 1fr 220px;
          align-items: center;
          min-height: 59px;
          border-bottom: 1px solid #ededed;
        }

        .table-heading strong {
          font-size: 16px;
          padding: 20px 40px;
        }

        .table-heading strong:last-child,
        .table-row span:last-child {
          border-left: 1px solid #ededed;
          height: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .table-row span {
          padding: 17px 40px;
          font-size: 14px;
          color: #777;
        }

        /* FOOTER */
        .products-footer {
          background: #3c4242;
          color: white;
          padding: 65px 8% 30px;
        }

        .footer-main {
          max-width: 1250px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1fr 1fr 2fr;
          gap: 50px;
          padding-bottom: 45px;
        }

        .footer-column {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 17px;
        }

        .footer-column h3 {
          font-size: 17px;
          margin: 0 0 12px;
        }

        .footer-column > a {
          color: #f0f0f0;
          text-decoration: none;
          font-size: 13px;
        }

        .footer-column > a:hover {
          color: #fff;
          text-decoration: underline;
        }

        .social-icons {
          display: flex;
          gap: 9px;
          margin-top: 55px;
        }

        .social-icons img {
          width: 30px;
          height: 30px;
          object-fit: contain;
        }

        .download-title {
          margin-top: 30px !important;
        }

        .app-buttons {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .app-buttons img {
          width: 145px;
          height: 45px;
          object-fit: contain;
        }

        .popular-categories {
          max-width: 1250px;
          margin: auto;
          border-top: 1px solid #697070;
          border-bottom: 1px solid #697070;
          padding: 20px 0;
        }

        .popular-categories summary {
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
          list-style: none;
          font-size: 17px;
          font-weight: bold;
        }

        .popular-categories summary::-webkit-details-marker {
          display: none;
        }

        .popular-categories summary img {
          width: 20px;
          height: 20px;
          object-fit: contain;
          transition: transform .2s ease;
        }

        .popular-categories[open] summary img {
          transform: rotate(180deg);
        }

        .popular-links {
          display: flex;
          flex-wrap: wrap;
          gap: 25px;
          padding-top: 25px;
        }

        .popular-links a {
          color: #eee;
          text-decoration: none;
          font-size: 13px;
        }

        .footer-copyright {
          text-align: center;
          padding-top: 30px;
          font-size: 13px;
        }

        /* RESPONSIVE */
        @media (max-width: 1500px) {
          .women-picture-gallery {
            grid-template-columns: repeat(3, minmax(0, 282px));
          }
        }

        @media (max-width: 1300px) {
          .products-layout {
            grid-template-columns: 240px minmax(0, 1fr);
            gap: 25px;
            padding: 0 4%;
          }

          .products-header {
            padding: 0 4%;
          }

          .women-picture-gallery {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 18px;
          }

          .women-product {
            width: 100%;
          }

          .women-picture-card {
            width: 100%;
            height: auto;
            aspect-ratio: 282 / 441;
          }

          .product-info {
            width: 100%;
          }

          .women-picture-card .picture-heart {
            left: auto !important;
            right: 10px !important;
          }

          .footer-main {
            gap: 25px;
          }
        }

        @media (max-width: 900px) {
          .products-header {
            flex-wrap: wrap;
            padding: 15px 4%;
            gap: 15px;
          }

          .products-nav {
            gap: 15px;
          }

          .products-search {
            width: 170px;
          }

          .products-layout {
            grid-template-columns: 210px minmax(0, 1fr);
            gap: 18px;
          }

          .women-picture-gallery {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .footer-main {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 750px) {
          .products-header {
            min-height: 75px;
            flex-wrap: wrap;
            padding: 15px 4%;
          }

          .products-nav {
            order: 3;
            width: 100%;
            justify-content: space-between;
            gap: 10px;
          }

          .products-nav a {
            font-size: 12px;
          }

          .products-search {
            width: 140px;
          }

          .header-icons {
            gap: 5px;
          }

          .header-icons a {
            width: 29px;
            height: 29px;
          }

          .header-icons img {
            width: 18px;
            height: 18px;
          }

          .breadcrumb {
            padding: 15px;
          }

          .products-layout {
            display: block;
            padding: 0 15px;
          }

          .filter-sidebar {
            margin-top: 15px;
          }

          .category-list {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 0 15px;
          }

          .products-content {
            padding-top: 30px;
          }

          .products-title-row {
            width: 895px;
            max-width: 100%;
            height: auto;
            min-height: 26px;
            gap: 10px;
          }

          .products-heading {
            font-size: 16px;
          }

          .products-title-options {
            gap: 12px;
          }

          .title-option {
            font-size: 12px;
          }

          .women-picture-gallery {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 15px 10px;
          }

          .women-picture-card {
            width: 100%;
            height: auto;
            aspect-ratio: 282 / 441;
          }

          .product-info {
            width: 100%;
          }

          .women-picture-card .picture-heart {
            top: 35px !important;
            right: 7px !important;
            left: auto !important;
            width: 31px !important;
            height: 31px !important;
            font-size: 21px !important;
          }

          .women-description,
          .best-price-section {
            margin-top: 60px;
            padding: 0 15px;
          }

          .table-heading,
          .table-row {
            grid-template-columns: 1fr 90px;
          }

          .table-heading strong,
          .table-row span {
            padding: 13px 10px;
            font-size: 11px;
          }

          .footer-main {
            grid-template-columns: repeat(2, 1fr);
          }

          .products-footer {
            padding: 40px 6% 25px;
          }
        }

        @media (max-width: 420px) {
          .color-circle {
            width: 28px;
            height: 28px;
          }

          .footer-main {
            gap: 30px 15px;
          }

          .app-buttons {
            flex-wrap: wrap;
          }

          .women-picture-gallery {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
          }

          .product-name {
            font-size: 11px;
          }

          .product-brand {
            font-size: 9px;
          }

          .product-price {
            font-size: 12px;
          }

          .products-heading {
            font-size: 14px;
          }

          .products-title-options {
            gap: 8px;
          }

          .title-option {
            font-size: 11px;
          }

          .women-picture-card .picture-heart {
            top: 35px !important;
            right: 5px !important;
            left: auto !important;
            width: 27px !important;
            height: 27px !important;
            font-size: 19px !important;
          }
        }
      `}</style>
    </main>
  );
}

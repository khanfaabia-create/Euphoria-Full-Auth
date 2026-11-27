
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const products = [
  { id: "1", name: "Knitted Joggers", price: 30, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500" },
  { id: "2", name: "Full Sleeve", price: 45, image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=500" },
  { id: "3", name: "Active T-Shirts", price: 25, image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500" },
  { id: "4", name: "Urban Shirts", price: 35, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
];

type CartItem = { id: string; quantity: number };

function readItems(key: string): CartItem[] {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
}

export default function ShopClient({
  page,
  image,
}: {
  page: "products" | "cart" | "wishlist" | "detail";
  image: string;
}) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setCart(readItems("euphoria-cart"));
    try {
      setWishlist(JSON.parse(localStorage.getItem("euphoria-wishlist") || "[]"));
    } catch {
      setWishlist([]);
    }
  }, []);

  function saveCart(next: CartItem[]) {
    setCart(next);
    localStorage.setItem("euphoria-cart", JSON.stringify(next));
  }

  function saveWishlist(next: string[]) {
    setWishlist(next);
    localStorage.setItem("euphoria-wishlist", JSON.stringify(next));
  }

  function addToCart(id: string) {
    const existing = cart.find(item => item.id === id);
    saveCart(existing
      ? cart.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item)
      : [...cart, { id, quantity: 1 }]
    );
    alert("Product added to cart!");
  }

  function toggleWishlist(id: string) {
    saveWishlist(
      wishlist.includes(id)
        ? wishlist.filter(item => item !== id)
        : [...wishlist, id]
    );
  }

  function changeQuantity(id: string, amount: number) {
    saveCart(
      cart
        .map(item => item.id === id
          ? { ...item, quantity: item.quantity + amount }
          : item
        )
        .filter(item => item.quantity > 0)
    );
  }

  function removeFromCart(id: string) {
    saveCart(cart.filter(item => item.id !== id));
  }

  const visibleProducts = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const shownProducts = page === "wishlist"
    ? products.filter(product => wishlist.includes(product.id))
    : page === "cart"
      ? products.filter(product => cart.some(item => item.id === product.id))
      : visibleProducts;

  const total = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product?.price || 0) * item.quantity;
  }, 0);

  return (
    <main style={{ fontFamily: "Arial, sans-serif", color: "#333" }}>
      {/* Original design image preserved */}
      <img
        src={image}
        alt="Euphoria page design"
        style={{ width: "100%", display: "block" }}
      />

      <section style={{ padding: "25px 6%" }}>
        <div style={{
          display: "flex", flexWrap: "wrap",
          gap: 12, justifyContent: "space-between",
          alignItems: "center", marginBottom: 25
        }}>
          <h2>
            {page === "cart" ? "My Cart" :
             page === "wishlist" ? "My Wishlist" :
             page === "detail" ? "Shop Products" : "Explore Products"}
          </h2>

          <div style={{ display: "flex", gap: 10 }}>
            <Link href="/wishlist">♡ Wishlist ({wishlist.length})</Link>
            <Link href="/cart">🛒 Cart ({cart.reduce((s, i) => s + i.quantity, 0)})</Link>
          </div>
        </div>

        {page === "products" && (
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search products..."
            style={{
              padding: 13, width: "100%", maxWidth: 450,
              border: "1px solid #ddd", borderRadius: 8,
              marginBottom: 25
            }}
          />
        )}

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))",
          gap: 20
        }}>
          {shownProducts.map(product => {
            const cartItem = cart.find(item => item.id === product.id);

            return (
              <article key={product.id} style={{
                border: "1px solid #eee",
                borderRadius: 12, padding: 12
              }}>
                <Link href={`/product-detail?id=${product.id}`}>
                  <img src={product.image} alt={product.name}
                    style={{
                      width: "100%", height: 210,
                      objectFit: "cover", borderRadius: 8
                    }}
                  />
                </Link>

                <h3>{product.name}</h3>
                <b>${product.price.toFixed(2)}</b>

                <div style={{
                  display: "flex", gap: 8,
                  flexWrap: "wrap", marginTop: 12
                }}>
                  <button onClick={() => addToCart(product.id)}>
                    Add to Cart
                  </button>
                  <button onClick={() => toggleWishlist(product.id)}>
                    {wishlist.includes(product.id) ? "♥ Saved" : "♡ Wishlist"}
                  </button>
                </div>

                {page === "cart" && cartItem && (
                  <div style={{ marginTop: 15 }}>
                    <button onClick={() => changeQuantity(product.id, -1)}>−</button>
                    <b style={{ padding: 12 }}>{cartItem.quantity}</b>
                    <button onClick={() => changeQuantity(product.id, 1)}>+</button>
                    <button onClick={() => removeFromCart(product.id)}>
                      Remove
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {shownProducts.length === 0 && (
          <p>No products found.</p>
        )}

        {page === "cart" && (
          <h2 style={{ marginTop: 25 }}>
            Total: ${total.toFixed(2)}
          </h2>
        )}

        {page === "cart" && cart.length > 0 && (
          <Link href="/checkout">Proceed to Checkout →</Link>
        )}
      </section>
    </main>
  );
}

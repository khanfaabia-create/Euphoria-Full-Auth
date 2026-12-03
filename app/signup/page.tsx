
"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import { signIn } from "next-auth/react";

export default function Signup() {
  const [show, setShow] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Search
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");

  // Language
  const [langOpen, setLangOpen] = useState(false);
  const [language, setLanguage] = useState("English (United States)");

  async function submit(e: FormEvent) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const r = await fetch("/api/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      const d = await r.json();

      setMessage(d.message);

      if (r.ok) {
        setTimeout(() => {
          location.href = "/login";
        }, 700);
      }
    } catch {
      setMessage("Unable to create account.");
    } finally {
      setLoading(false);
    }
  }

  function handleSearch(e: FormEvent) {
    e.preventDefault();

    const query = search.trim();

    if (!query) {
      setSearchOpen(false);
      return;
    }

    window.location.href = `/?search=${encodeURIComponent(query)}`;
  }

  function selectLanguage(lang: string) {
    setLanguage(lang);
    setLangOpen(false);
  }

  return (
    <main className="site">
      {/* HEADER */}
      <header className="header">
        <div className="logo">
          Euphoria
          <small>FEEL THE STYLE</small>
        </div>

        {/* SEARCH */}
        <div className="search">
          {searchOpen ? (
            <form onSubmit={handleSearch} className="search-form">
              <span>⌕</span>

              <input
                autoFocus
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search"
                aria-label="Search"
              />

              <button
                type="button"
                className="search-close"
                onClick={() => {
                  setSearch("");
                  setSearchOpen(false);
                }}
              >
                ×
              </button>
            </form>
          ) : (
            <button
              type="button"
              className="search-button"
              onClick={() => setSearchOpen(true)}
            >
              ⌕ <span>Search</span>
            </button>
          )}
        </div>

        <nav className="header-right">
          {/* LANGUAGE */}
          <div className="language-wrapper">
            <button
              type="button"
              className="lang"
              onClick={() => setLangOpen(!langOpen)}
            >
              {language}⌄
            </button>

            {langOpen && (
              <div className="language-menu">
                <button
                  type="button"
                  onClick={() =>
                    selectLanguage("English (United States)")
                  }
                >
                  English (United States)
                </button>

                <button
                  type="button"
                  onClick={() =>
                    selectLanguage("English (United Kingdom)")
                  }
                >
                  English (United Kingdom)
                </button>
              </div>
            )}
          </div>

          {/* LOGIN */}
          <button
            type="button"
            className="header-btn"
            onClick={() => (location.href = "/login")}
          >
            Login
          </button>

          {/* SIGN UP */}
          <button
            type="button"
            className="header-btn active"
          >
            Sign Up
          </button>
        </nav>
      </header>

      {/* SIGNUP PAGE */}
      <section className="login-page">
        {/* IMAGE */}
        <div className="visual">
          <Image
            src="/images/auth/bert-b-rhNf6hB41s-unsplash 2.png"
            alt="Euphoria fashion"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 48vw"
            style={{ objectFit: "contain" }}
          />
        </div>

        {/* SIGNUP FORM */}
        <section className="form-panel">
          <div className="form-inner">
            <h1>Sign Up</h1>

            {/* GOOGLE SIGNUP */}
            <button
              type="button"
              className="social google"
              onClick={() =>
                signIn("google", {
                  callbackUrl: "/",
                })
              }
            >
              G &nbsp; Continue With Google
            </button>

            <div className="divider">
              <span>OR</span>
            </div>

            <form onSubmit={submit}>
              {/* FULL NAME */}
              <label className="label">
                Full name
              </label>

              <input
                className="field"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                required
              />

              {/* EMAIL */}
              <label className="label">
                Email address
              </label>

              <input
                className="field"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />

              {/* PASSWORD */}
              <label className="label">
                Password
              </label>

              <div className="pass-wrap">
                <input
                  className="field"
                  type={show ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  required
                />

                <button
                  className="show"
                  type="button"
                  onClick={() => setShow(!show)}
                >
                  {show ? "Hide" : "Show"}
                </button>
              </div>

              {/* MESSAGE */}
              {message && (
                <div
                  className={
                    message.includes("successfully")
                      ? "success"
                      : "error"
                  }
                >
                  {message}
                </div>
              )}

              {/* CREATE ACCOUNT */}
              <button
                className="signin"
                type="submit"
                disabled={loading}
              >
                {loading ? "Creating..." : "Create Account"}
              </button>
            </form>

            {/* BOTTOM */}
            <div className="bottom">
              Already have an account?{" "}
              <a href="/login">Sign in</a>
            </div>
          </div>
        </section>
      </section>

      {/* RESPONSIVE MOBILE STYLING */}
      <style jsx global>{`
        @media screen and (max-width: 768px) {
          .site {
            width: 100%;
            min-height: 100vh;
            min-height: 100svh;
            overflow-x: hidden;
          }

          .login-page {
            display: flex;
            flex-direction: column;
            width: 100%;
            min-height: auto;
          }

          .visual {
            position: relative;
            width: 100%;
            height: clamp(260px, 55vw, 390px);
            min-height: 0;
            flex: none;
            overflow: hidden;
          }

          .form-panel {
            width: 100%;
            height: auto;
            min-height: 450px;
            padding: 40px 7%;
            box-sizing: border-box;
            overflow: visible;
          }

          .form-inner {
            width: 100%;
            max-width: 450px;
            margin: 0 auto;
          }

          .form-inner .field {
            max-width: 100%;
            box-sizing: border-box;
          }

          .pass-wrap {
            width: 100%;
            box-sizing: border-box;
          }

          .pass-wrap .field {
            width: 100%;
          }

          .signin,
          .social {
            max-width: 100%;
            box-sizing: border-box;
          }

          .header {
            flex-wrap: wrap;
          }

          .header-right {
            max-width: 100%;
          }
        }

        @media screen and (max-width: 480px) {
          .visual {
            height: 260px;
          }

          .form-panel {
            padding: 32px 6%;
          }

          .form-inner {
            max-width: 100%;
          }

          .header {
            width: 100%;
          }

          .search-form input {
            min-width: 0;
            max-width: 100%;
          }
        }
      `}</style>
    </main>
  );
}

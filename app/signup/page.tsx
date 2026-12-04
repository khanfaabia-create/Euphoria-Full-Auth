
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

  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");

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
        body: JSON.stringify({ name, email, password }),
      });

      const d = await r.json();
      setMessage(d.message);

      if (r.ok) {
        setTimeout(() => {
          window.location.href = "/login";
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

  return (
    <main className="signup-site">

      {/* HEADER */}
      <header className="signup-header">

        <a href="/" className="signup-logo">
          <span>Euphoria</span>
          <small>FEEL THE STYLE</small>
        </a>

        <div className="signup-search">
          {searchOpen ? (
            <form onSubmit={handleSearch} className="signup-search-form">
              <span>⌕</span>
              <input
                autoFocus
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search"
              />
              <button
                type="button"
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
              className="signup-search-button"
              type="button"
              onClick={() => setSearchOpen(true)}
            >
              ⌕ <span>Search</span>
            </button>
          )}
        </div>

        <nav className="signup-nav">

          <div className="signup-language">
            <button
              type="button"
              className="signup-lang-button"
              onClick={() => setLangOpen(!langOpen)}
            >
              {language} <span>⌄</span>
            </button>

            {langOpen && (
              <div className="signup-language-menu">
                <button
                  type="button"
                  onClick={() => {
                    setLanguage("English (United States)");
                    setLangOpen(false);
                  }}
                >
                  English (United States)
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setLanguage("English (United Kingdom)");
                    setLangOpen(false);
                  }}
                >
                  English (United Kingdom)
                </button>
              </div>
            )}
          </div>

          <button
            className="signup-header-btn"
            type="button"
            onClick={() => window.location.href = "/login"}
          >
            Login
          </button>

          <button
            className="signup-header-btn selected"
            type="button"
          >
            Sign Up
          </button>

        </nav>
      </header>

      {/* MAIN CONTENT */}
      <section className="signup-main">

        {/* LEFT IMAGE */}
        <div className="signup-visual">
          <Image
            src="/images/auth/bert-b-rhNf6hB41s-unsplash 2.png"
            alt="Euphoria fashion"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            style={{ objectFit: "cover" }}
          />
        </div>

        {/* RIGHT FORM */}
        <div className="signup-form-panel">

          <div className="signup-form-inner">

            <h1>Sign Up</h1>

            <p className="signup-subtitle">
              Create your account and discover your style.
            </p>

            {/* GOOGLE */}
            <button
              type="button"
              className="signup-google"
              onClick={() =>
                signIn("google", {
                  callbackUrl: "/",
                })
              }
            >
              <span className="google-letter">G</span>
              Continue With Google
            </button>

            {/* DIVIDER */}
            <div className="signup-divider">
              <span>OR</span>
            </div>

            {/* FORM */}
            <form onSubmit={submit} className="signup-form">

              <div className="signup-input-group">
                <label htmlFor="signup-name">Full name</label>
                <input
                  id="signup-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  autoComplete="name"
                  required
                />
              </div>

              <div className="signup-input-group">
                <label htmlFor="signup-email">Email address</label>
                <input
                  id="signup-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="signup-input-group">
                <label htmlFor="signup-password">Password</label>

                <div className="signup-password-wrap">
                  <input
                    id="signup-password"
                    type={show ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a password"
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShow(!show)}
                  >
                    {show ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {message && (
                <div
                  className={
                    message.toLowerCase().includes("success")
                      ? "signup-success"
                      : "signup-error"
                  }
                  role="status"
                >
                  {message}
                </div>
              )}

              <button
                className="signup-create-btn"
                type="submit"
                disabled={loading}
              >
                {loading ? "Creating..." : "Create Account"}
              </button>

            </form>

            <div className="signup-bottom">
              Already have an account?
              <a href="/login">Sign in</a>
            </div>

          </div>
        </div>

      </section>

      {/* COMPLETE PAGE STYLING */}
      <style jsx global>{`

        * {
          box-sizing: border-box;
        }

        .signup-site {
          width: 100%;
          min-height: 100vh;
          background: #fff;
          color: #333;
          overflow-x: hidden;
          font-family: Arial, Helvetica, sans-serif;
        }

        /* HEADER */

        .signup-header {
          width: 100%;
          min-height: 88px;
          padding: 14px 5%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
          background: #fff;
          border-bottom: 1px solid #eee;
          position: relative;
          z-index: 10;
        }

        .signup-logo {
          display: flex;
          flex-direction: column;
          text-decoration: none;
          color: #333;
          flex-shrink: 0;
        }

        .signup-logo span {
          font-size: 30px;
          font-weight: 800;
          letter-spacing: -1px;
        }

        .signup-logo small {
          font-size: 10px;
          letter-spacing: 3px;
          margin-top: 2px;
        }

        .signup-search {
          flex: 1;
          max-width: 330px;
        }

        .signup-search-button,
        .signup-search-form {
          width: 100%;
          height: 44px;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 0 15px;
          background: #f6f6f6;
          border: 1px solid #eee;
          border-radius: 7px;
          color: #555;
          font-size: 15px;
        }

        .signup-search-button {
          cursor: pointer;
          text-align: left;
        }

        .signup-search-form input {
          flex: 1;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          font-size: 14px;
        }

        .signup-search-form button {
          border: none;
          background: transparent;
          font-size: 22px;
          cursor: pointer;
        }

        .signup-nav {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .signup-language {
          position: relative;
        }

        .signup-lang-button {
          border: none;
          background: transparent;
          font-size: 13px;
          color: #333;
          cursor: pointer;
          white-space: nowrap;
        }

        .signup-language-menu {
          position: absolute;
          top: 35px;
          right: 0;
          width: 215px;
          background: white;
          border: 1px solid #ddd;
          border-radius: 7px;
          box-shadow: 0 5px 20px #00000015;
          z-index: 20;
          overflow: hidden;
        }

        .signup-language-menu button {
          display: block;
          width: 100%;
          padding: 12px;
          border: none;
          background: white;
          text-align: left;
          cursor: pointer;
          font-size: 13px;
        }

        .signup-language-menu button:hover {
          background: #f5f5f5;
        }

        .signup-header-btn {
          padding: 11px 21px;
          border: 1px solid #3c4242;
          border-radius: 7px;
          background: white;
          color: #333;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
        }

        .signup-header-btn.selected {
          background: #3c4242;
          color: white;
        }

        /* MAIN LAYOUT */

        .signup-main {
          width: 100%;
          min-height: calc(100vh - 88px);
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: stretch;
        }

        /* IMAGE */

        .signup-visual {
          position: relative;
          min-height: 650px;
          width: 100%;
          overflow: hidden;
          background: #f2eeee;
        }

        /* FORM PANEL */

        .signup-form-panel {
          width: 100%;
          min-height: 650px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 55px 9%;
          background: #fff;
        }

        .signup-form-inner {
          width: 100%;
          max-width: 440px;
          margin: auto;
        }

        .signup-form-inner h1 {
          margin: 0 0 10px;
          color: #333;
          font-size: 38px;
          font-weight: 700;
          line-height: 1.2;
        }

        .signup-subtitle {
          color: #777;
          font-size: 14px;
          margin: 0 0 28px;
          line-height: 1.6;
        }

        /* GOOGLE BUTTON */

        .signup-google {
          width: 100%;
          min-height: 52px;
          border: 1px solid #ddd;
          border-radius: 7px;
          background: white;
          color: #333;
          font-size: 15px;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          cursor: pointer;
          transition: background .2s;
        }

        .signup-google:hover {
          background: #f8f8f8;
        }

        .google-letter {
          font-size: 19px;
          font-weight: 800;
          color: #4285f4;
        }

        /* DIVIDER */

        .signup-divider {
          display: flex;
          align-items: center;
          gap: 15px;
          margin: 25px 0;
          color: #888;
          font-size: 13px;
        }

        .signup-divider::before,
        .signup-divider::after {
          content: "";
          flex: 1;
          height: 1px;
          background: #ddd;
        }

        /* INPUTS */

        .signup-form {
          width: 100%;
        }

        .signup-input-group {
          width: 100%;
          margin-bottom: 19px;
        }

        .signup-input-group label {
          display: block;
          margin-bottom: 9px;
          color: #333;
          font-size: 14px;
          font-weight: 600;
        }

        .signup-input-group input {
          width: 100%;
          height: 51px;
          padding: 0 15px;
          border: 1px solid #ddd;
          border-radius: 7px;
          background: white;
          color: #333;
          font-size: 14px;
          outline: none;
          transition: border .2s;
        }

        .signup-input-group input:focus {
          border-color: #3c4242;
        }

        .signup-input-group input::placeholder {
          color: #aaa;
        }

        .signup-password-wrap {
          position: relative;
          width: 100%;
        }

        .signup-password-wrap input {
          padding-right: 65px;
        }

        .signup-password-wrap button {
          position: absolute;
          right: 13px;
          top: 50%;
          transform: translateY(-50%);
          border: none;
          background: transparent;
          color: #555;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
        }

        /* MESSAGES */

        .signup-success,
        .signup-error {
          margin: 12px 0;
          padding: 12px;
          border-radius: 6px;
          font-size: 13px;
        }

        .signup-success {
          color: #176b35;
          background: #eaf7ed;
        }

        .signup-error {
          color: #b42318;
          background: #fff0ef;
        }

        /* CREATE BUTTON */

        .signup-create-btn {
          width: 100%;
          min-height: 52px;
          margin-top: 8px;
          border: none;
          border-radius: 7px;
          background: #3c4242;
          color: white;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: background .2s;
        }

        .signup-create-btn:hover {
          background: #252929;
        }

        .signup-create-btn:disabled {
          opacity: .6;
          cursor: not-allowed;
        }

        /* BOTTOM */

        .signup-bottom {
          margin-top: 25px;
          text-align: center;
          color: #777;
          font-size: 14px;
        }

        .signup-bottom a {
          margin-left: 5px;
          color: #3c4242;
          font-weight: 700;
          text-decoration: none;
        }

        .signup-bottom a:hover {
          text-decoration: underline;
        }

        /* TABLET */

        @media screen and (max-width: 900px) {
          .signup-header {
            padding: 14px 3%;
            gap: 12px;
          }

          .signup-logo span {
            font-size: 25px;
          }

          .signup-nav {
            gap: 7px;
          }

          .signup-header-btn {
            padding: 10px 13px;
          }

          .signup-form-panel {
            padding: 40px 7%;
          }
        }

        /* MOBILE */

        @media screen and (max-width: 768px) {
          .signup-header {
            min-height: auto;
            padding: 14px 16px;
            display: flex;
            flex-wrap: wrap;
            gap: 13px;
          }

          .signup-logo {
            order: 1;
          }

          .signup-search {
            order: 3;
            flex: 1 0 100%;
            max-width: 100%;
          }

          .signup-nav {
            order: 2;
            margin-left: auto;
            gap: 7px;
          }

          .signup-lang-button {
            font-size: 11px;
            max-width: 125px;
            overflow: hidden;
          }

          .signup-header-btn {
            padding: 9px 12px;
            font-size: 12px;
          }

          .signup-main {
            display: flex;
            flex-direction: column;
            min-height: auto;
          }

          .signup-visual {
            width: 100%;
            height: 310px;
            min-height: 0;
            flex: none;
          }

          .signup-form-panel {
            width: 100%;
            min-height: auto;
            padding: 40px 22px 45px;
          }

          .signup-form-inner {
            width: 100%;
            max-width: 450px;
          }

          .signup-form-inner h1 {
            font-size: 32px;
          }

          .signup-google {
            min-height: 49px;
          }
        }

        /* SMALL MOBILE */

        @media screen and (max-width: 380px) {
          .signup-header {
            padding: 12px;
          }

          .signup-logo span {
            font-size: 23px;
          }

          .signup-lang-button {
            max-width: 105px;
            font-size: 10px;
          }

          .signup-header-btn {
            padding: 8px 9px;
            font-size: 11px;
          }

          .signup-visual {
            height: 250px;
          }

          .signup-form-panel {
            padding: 32px 17px;
          }

          .signup-form-inner h1 {
            font-size: 29px;
          }
        }

      `}</style>

    </main>
  );
}

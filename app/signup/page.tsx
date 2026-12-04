
"use client";

import Image from "next/image";
import { FormEvent, ChangeEvent, useState } from "react";
import { signIn } from "next-auth/react";

export default function Signup() {
  const [show, setShow] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error" | "">("");
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("English (United States)");

  function handleSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const query = search.trim();

    if (!query) return;

    window.location.href = `/?search=${encodeURIComponent(query)}`;
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setMessageType("");

    if (!name.trim() || !email.trim() || !password) {
      setMessage("Please fill in all fields.");
      setMessageType("error");
      return;
    }

    setLoading(true);

    try {
      const r = await fetch("/api/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          password,
        }),
      });

      const d = await r.json();

      if (!r.ok) {
        setMessage(d.message || "Unable to create account.");
        setMessageType("error");
        return;
      }

      setMessage(d.message || "Account created successfully!");
      setMessageType("success");

      window.setTimeout(() => {
        window.location.href = "/login";
      }, 700);
    } catch {
      setMessage("Unable to create account.");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  }

  function handleLanguageChange(e: ChangeEvent<HTMLSelectElement>) {
    setLanguage(e.target.value);
  }

  return (
    <main className="signup-site">
      <style jsx global>{`
        html,
        body {
          margin: 0;
          padding: 0;
          width: 100%;
          min-width: 320px;
          overflow-x: hidden;
        }

        * {
          box-sizing: border-box;
        }

        .signup-site {
          width: 100%;
          height: 100vh;
          height: 100svh;
          min-height: 600px;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          background: #fff;
          color: #333;
          font-family: Arial, sans-serif;
        }

        /* HEADER */
        .signup-header {
          width: 100%;
          height: 76px;
          min-height: 76px;
          flex: 0 0 76px;
          display: grid;
          grid-template-columns: 155px 184px minmax(0, 1fr);
          align-items: center;
          gap: 24px;
          padding: 8px 4%;
          border-bottom: 1px solid #e5e5e5;
          background: #fff;
        }

        /* ORIGINAL EUPHORIA LOGO */
        .signup-logo {
          width: 155px;
          height: 58px;
          display: block;
          flex-shrink: 0;
        }

        /* SEARCH: 184 x 46 */
        .signup-search {
          width: 184px;
          height: 46px;
          min-width: 0;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 48px;
          border: 1px solid #e5e5e5;
          border-radius: 8px;
          background: #f5f5f5;
        }

        .signup-search-icon {
          flex: 0 0 auto;
          color: #777;
          font-size: 18px;
          line-height: 1;
        }

        .signup-search input {
          width: 100%;
          min-width: 0;
          padding: 0;
          border: 0;
          outline: 0;
          background: transparent;
          color: #333;
          font-size: 13px;
        }

        .signup-search input::placeholder {
          color: #777;
          opacity: 1;
        }

        .signup-header-right {
          min-width: 0;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 12px;
        }

        .signup-language {
          width: 175px;
          max-width: 175px;
          min-width: 0;
          padding: 0 5px;
          border: 0;
          outline: 0;
          background: #fff;
          color: #333;
          font-size: 13px;
          cursor: pointer;
        }

        .signup-header-btn {
          min-width: 82px;
          height: 40px;
          flex: 0 0 auto;
          padding: 0 12px;
          border: 1px solid #8a33fd;
          border-radius: 7px;
          background: #fff;
          color: #8a33fd;
          font-size: 14px;
          font-weight: 600;
          white-space: nowrap;
          cursor: pointer;
        }

        .signup-header-btn:hover {
          background: #faf7ff;
        }

        .signup-header-btn.active {
          border-color: #8a33fd;
          background: #8a33fd;
          color: #fff;
        }

        .signup-header-btn.active:hover {
          background: #7025d9;
        }

        /* DESKTOP: 40% IMAGE / 60% FORM */
        .signup-layout {
          width: 100%;
          flex: 1 1 auto;
          min-height: 0;
          display: grid;
          grid-template-columns: 40% minmax(0, 60%);
          overflow: hidden;
        }

        .signup-visual {
          position: relative;
          width: 100%;
          min-width: 0;
          min-height: 0;
          overflow: hidden;
          background: #f5f1ed;
        }

        .signup-visual img {
          object-fit: contain !important;
          object-position: center center !important;
        }

        .signup-form-panel {
          width: 100%;
          min-width: 0;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 28px 8%;
          background: #fff;
          overflow-y: auto;
        }

        .signup-form-inner {
          width: 100%;
          max-width: 450px;
          margin: auto;
        }

        .signup-form-inner h1 {
          margin: 0 0 20px;
          color: #333;
          font-size: clamp(28px, 2.4vw, 36px);
          font-weight: 800;
          line-height: 1.2;
        }

        /* GOOGLE BUTTON */
        .signup-social {
          width: 100%;
          min-height: 46px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 11px 14px;
          margin-bottom: 15px;
          border: 1px solid #777;
          border-radius: 7px;
          background: #fff;
          color: #333;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
        }

        .signup-social:hover {
          background: #faf7ff;
          border-color: #8a33fd;
        }

        .signup-google-mark {
          display: inline-block;
          margin-right: 11px;
          color: #4285f4;
          font-size: 19px;
          font-weight: 800;
        }

        /* DIVIDER */
        .signup-divider {
          display: flex;
          align-items: center;
          gap: 15px;
          margin: 12px 0 22px;
          color: #777;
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
        .signup-label {
          display: block;
          margin-bottom: 8px;
          color: #444;
          font-size: 14px;
          font-weight: 600;
        }

        .signup-field {
          display: block;
          width: 100%;
          height: 46px;
          padding: 11px 13px;
          margin-bottom: 15px;
          border: 1px solid #777;
          border-radius: 7px;
          outline: 0;
          background: #fff;
          color: #333;
          font-family: Arial, sans-serif;
          font-size: 15px;
        }

        .signup-field:focus {
          border: 2px solid #8a33fd;
        }

        .signup-pass-wrap {
          position: relative;
          width: 100%;
        }

        .signup-pass-wrap .signup-field {
          padding-right: 75px;
          margin-bottom: 5px;
        }

        .signup-show {
          position: absolute;
          top: 13px;
          right: 13px;
          border: 0;
          background: transparent;
          color: #777;
          font-size: 13px;
          cursor: pointer;
        }

        /* CREATE ACCOUNT */
        .signup-submit {
          min-width: 145px;
          min-height: 44px;
          padding: 10px 23px;
          margin-top: 17px;
          border: 0;
          border-radius: 7px;
          background: #8a33fd;
          color: #fff;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
        }

        .signup-submit:hover {
          background: #7025d9;
        }

        .signup-submit:disabled {
          opacity: .65;
          cursor: not-allowed;
        }

        /* MESSAGES */
        .signup-error,
        .signup-success {
          padding: 11px;
          margin: 12px 0 0;
          border-radius: 6px;
          font-size: 13px;
          line-height: 1.5;
          overflow-wrap: anywhere;
        }

        .signup-error {
          border: 1px solid #f4bcbc;
          background: #fff0f0;
          color: #d00000;
        }

        .signup-success {
          border: 1px solid #b9e5c5;
          background: #effbf2;
          color: #16803c;
        }

        /* BOTTOM */
        .signup-bottom {
          margin-top: 17px;
          color: #555;
          font-size: 13px;
        }

        .signup-bottom a {
          color: #444;
          text-decoration: underline;
        }

        .signup-bottom a:hover {
          color: #8a33fd;
        }

        /* SHORT LAPTOP SCREENS */
        @media (min-width: 851px) and (max-height: 750px) {
          .signup-form-panel {
            padding: 12px 7%;
          }

          .signup-form-inner h1 {
            margin-bottom: 14px;
          }

          .signup-social {
            min-height: 40px;
            padding: 8px;
            margin-bottom: 9px;
          }

          .signup-divider {
            margin: 7px 0 13px;
          }

          .signup-field {
            height: 41px;
            margin-bottom: 9px;
          }

          .signup-pass-wrap .signup-field {
            margin-bottom: 4px;
          }

          .signup-submit {
            min-height: 41px;
            margin-top: 12px;
          }

          .signup-bottom {
            margin-top: 9px;
          }
        }

        /* TABLET AND MOBILE */
        @media (max-width: 1100px) and (min-width: 851px) {
          .signup-header {
            grid-template-columns: 130px 184px minmax(0, 1fr);
            gap: 15px;
            padding-right: 3%;
            padding-left: 3%;
          }

          .signup-logo {
            width: 130px;
            height: 50px;
          }

          .signup-language {
            display: none;
          }

          .signup-header-right {
            gap: 8px;
          }

          .signup-header-btn {
            min-width: 76px;
            padding: 0 9px;
            font-size: 13px;
          }
        }

        @media (max-width: 850px) {
          .signup-site {
            height: auto;
            min-height: 100vh;
            min-height: 100svh;
            overflow: visible;
          }

          .signup-header {
            height: auto;
            min-height: 72px;
            flex: 0 0 auto;
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            gap: 12px;
            padding: 12px 4%;
          }

          .signup-logo {
            width: 130px;
            height: 48px;
          }

          .signup-header-right {
            margin-left: auto;
            gap: 7px;
          }

          .signup-language {
            display: none;
          }

          .signup-header-btn {
            min-width: 68px;
            height: 37px;
            padding: 0 10px;
            font-size: 12px;
          }

          .signup-search {
            order: 3;
            width: 100%;
            height: 46px;
            flex: 1 0 100%;
            padding: 12px 14px;
          }

          .signup-layout {
            display: flex;
            flex-direction: column;
            min-height: 0;
            flex: 1 0 auto;
            overflow: visible;
          }

          .signup-visual {
            width: 100%;
            height: 190px;
            min-height: 190px;
            flex: 0 0 190px;
          }

          .signup-visual img {
            object-fit: cover !important;
            object-position: center center !important;
          }

          .signup-form-panel {
            width: 100%;
            height: auto;
            min-height: 450px;
            padding: 35px 7%;
            overflow: visible;
          }

          .signup-form-inner {
            max-width: 500px;
          }
        }

        @media (max-width: 480px) {
          .signup-header {
            padding: 12px 4%;
            gap: 10px;
          }

          .signup-logo {
            width: 115px;
            height: 43px;
          }

          .signup-header-right {
            gap: 6px;
          }

          .signup-header-btn {
            min-width: 64px;
            height: 36px;
            padding: 0 8px;
            font-size: 12px;
          }

          .signup-search {
            width: 100%;
            padding: 12px 14px;
          }

          .signup-visual {
            height: 165px;
            min-height: 165px;
            flex-basis: 165px;
          }

          .signup-form-panel {
            min-height: 430px;
            padding: 30px 6% 42px;
          }

          .signup-form-inner h1 {
            font-size: 27px;
          }

          .signup-social {
            font-size: 14px;
          }

          .signup-field {
            height: 45px;
            font-size: 14px;
          }

          .signup-submit {
            min-height: 45px;
            font-size: 14px;
          }
        }
      `}</style>

      {/* HEADER */}
      <header className="signup-header">
        <a href="/" className="signup-logo" aria-label="Euphoria Home">
          <Image
            src="/images/auth/Logo.png"
            alt="Euphoria Logo"
            width={180}
            height={65}
            priority
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              objectPosition: "left center",
            }}
          />
        </a>

        {/* SEARCH */}
        <form className="signup-search" onSubmit={handleSearch}>
          <span className="signup-search-icon">⌕</span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search"
            aria-label="Search"
          />
        </form>

        {/* LANGUAGE AND HEADER BUTTONS */}
        <nav className="signup-header-right">
          <select
            className="signup-language"
            value={language}
            onChange={handleLanguageChange}
            aria-label="Language"
          >
            <option value="English (United States)">English (United States)</option>
            <option value="English (United Kingdom)">English (United Kingdom)</option>
            <option value="English (Australia)">English (Australia)</option>
          </select>

          <button
            className="signup-header-btn"
            type="button"
            onClick={() => {
              window.location.href = "/login";
            }}
          >
            Login
          </button>

          <button className="signup-header-btn active" type="button">
            Sign Up
          </button>
        </nav>
      </header>

      {/* SIGNUP CONTENT */}
      <section className="signup-layout">
        {/* LEFT IMAGE */}
        <div className="signup-visual">
          <Image
            src="/images/auth/bert-b-rhNf6hB41s-unsplash 2.png"
            alt="Euphoria fashion"
            fill
            priority
            sizes="(max-width: 850px) 100vw, 40vw"
            style={{
              objectFit: "contain",
              objectPosition: "center center",
            }}
          />
        </div>

        {/* SIGNUP FORM */}
        <section className="signup-form-panel">
          <div className="signup-form-inner">
            <h1>Sign Up</h1>

            <button
              className="signup-social"
              type="button"
              onClick={() =>
                signIn("google", {
                  callbackUrl: "/",
                })
              }
            >
              <span className="signup-google-mark">G</span>
              Continue With Google
            </button>

            <div className="signup-divider">
              <span>OR</span>
            </div>

            <form onSubmit={submit}>
              <label className="signup-label" htmlFor="signup-name">
                Full name
              </label>
              <input
                id="signup-name"
                className="signup-field"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                placeholder="Your name"
                required
              />

              <label className="signup-label" htmlFor="signup-email">
                Email address
              </label>
              <input
                id="signup-email"
                className="signup-field"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                placeholder="you@example.com"
                required
              />

              <label className="signup-label" htmlFor="signup-password">
                Password
              </label>
              <div className="signup-pass-wrap">
                <input
                  id="signup-password"
                  className="signup-field"
                  type={show ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  placeholder="Create a password"
                  required
                />
                <button
                  className="signup-show"
                  type="button"
                  onClick={() => setShow((current) => !current)}
                  aria-label={show ? "Hide password" : "Show password"}
                >
                  {show ? "Hide" : "Show"}
                </button>
              </div>

              {message && (
                <div
                  className={messageType === "success" ? "signup-success" : "signup-error"}
                  role="status"
                >
                  {message}
                </div>
              )}

              <button
                className="signup-submit"
                type="submit"
                disabled={loading}
              >
                {loading ? "Creating..." : "Create Account"}
              </button>
            </form>

            <div className="signup-bottom">
              Already have an account? <a href="/login">Sign in</a>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}

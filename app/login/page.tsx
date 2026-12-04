"use client";

import Image from "next/image";
import { FormEvent, ChangeEvent, useState } from "react";
import { signIn } from "next-auth/react";

export default function LoginPage() {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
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
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const result = await signIn("credentials", {
        email: email.trim().toLowerCase(),
        password,
        redirect: false,
        callbackUrl: "/",
      });

      if (result?.error) {
        setError("Email or password is incorrect.");
      } else {
        window.location.href = result?.url || "/";
      }
    } catch {
      setError("Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleLanguageChange(e: ChangeEvent<HTMLSelectElement>) {
    setLanguage(e.target.value);
  }

  return (
    <main className="site">
      <style jsx global>{`
        * {
          box-sizing: border-box;
        }

        html,
        body {
          margin: 0;
          padding: 0;
          font-family: Arial, sans-serif;
          overflow-x: hidden;
        }

        body {
          min-width: 320px;
        }

        .site {
          width: 100%;
          min-height: 100vh;
          min-height: 100svh;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          background: white;
        }

        /* HEADER */
        .header {
          width: 100%;
          height: 76px;
          min-height: 76px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          padding: 8px 4%;
          border-bottom: 1px solid #e5e5e5;
          background: white;
        }

        /* ORIGINAL EUPHORIA LOGO */
        .logo {
          width: 155px;
          height: 58px;
          flex: 0 0 155px;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          text-decoration: none;
        }

        .logo img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: left center;
        }

        /* SEARCH: 184 x 46 */
        .search {
          width: 184px;
          min-width: 184px;
          height: 46px;
          flex: 0 0 184px;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 48px;
          background: #f5f5f5;
          border: 1px solid #e5e5e5;
          border-radius: 8px;
        }

        .search-icon {
          flex: 0 0 auto;
          font-size: 18px;
          line-height: 1;
          color: #777;
        }

        .search input {
          width: 100%;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          font-size: 14px;
          color: #333;
        }

        .search input::placeholder {
          color: #777;
        }

        .search button {
          flex: 0 0 auto;
          border: none;
          background: transparent;
          color: #777;
          cursor: pointer;
          font-size: 16px;
          padding: 0;
        }

        /* HEADER ACTIONS */
        .header-right {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 12px;
          flex-shrink: 0;
        }

        .lang {
          width: 175px;
          max-width: 175px;
          border: none;
          outline: none;
          background: transparent;
          font-size: 13px;
          cursor: pointer;
        }

        .header-btn {
          min-width: 82px;
          height: 40px;
          padding: 0 14px;
          border: 1px solid #8a33fd;
          border-radius: 7px;
          background: white;
          color: #8a33fd;
          font-size: 14px;
          font-weight: 600;
          white-space: nowrap;
          cursor: pointer;
        }

        .header-btn:hover {
          background: #faf7ff;
        }

        .header-btn.active {
          background: #8a33fd;
          color: white;
          border-color: #8a33fd;
        }

        .header-btn.active:hover {
          background: #7025d9;
        }

        /* LOGIN LAYOUT: 40% IMAGE / 60% FORM */
        .login-page {
          width: 100%;
          flex: 1;
          min-height: calc(100vh - 76px);
          min-height: calc(100svh - 76px);
          display: grid;
          grid-template-columns: 40% minmax(0, 60%);
          overflow: hidden;
        }

        /* IMAGE */
        .visual {
          position: relative;
          width: 100%;
          height: 100%;
          min-height: 0;
          overflow: hidden;
          background: #f5f1ed;
        }

        .visual img {
          object-fit: contain !important;
          object-position: center center !important;
        }

        /* FORM PANEL */
        .form-panel {
          width: 100%;
          min-width: 0;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 28px 8%;
          background: white;
          overflow-y: auto;
        }

        .form-inner {
          width: 100%;
          max-width: 450px;
          margin: auto;
        }

        .form-inner h1 {
          font-size: clamp(28px, 2.4vw, 36px);
          font-weight: 800;
          line-height: 1.2;
          color: #333;
          margin: 0 0 24px;
        }

        /* GOOGLE BUTTON */
        .social {
          width: 100%;
          min-height: 44px;
          padding: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          background: white;
          border: 1px solid #777;
          border-radius: 7px;
          font-size: 15px;
          color: #8a33fd;
          cursor: pointer;
          margin-bottom: 15px;
        }

        .social:hover {
          background: #faf7ff;
        }

        .google-mark {
          color: #4285f4;
          font-size: 19px;
          font-weight: 700;
        }

        /* DIVIDER */
        .divider {
          display: flex;
          align-items: center;
          gap: 15px;
          margin: 12px 0 23px;
          color: #777;
          font-size: 13px;
        }

        .divider::before,
        .divider::after {
          content: "";
          flex: 1;
          height: 1px;
          background: #ddd;
        }

        /* INPUTS */
        .label {
          display: block;
          margin-bottom: 8px;
          color: #444;
          font-size: 14px;
        }

        .field {
          display: block;
          width: 100%;
          height: 46px;
          padding: 11px 13px;
          border: 1px solid #777;
          border-radius: 7px;
          font-size: 15px;
          outline: none;
          margin-bottom: 17px;
          background: white;
        }

        .field:focus {
          border: 2px solid #8a33fd;
        }

        .pass-wrap {
          position: relative;
          width: 100%;
        }

        .pass-wrap .field {
          padding-right: 75px;
          margin-bottom: 5px;
        }

        .show {
          position: absolute;
          right: 13px;
          top: 13px;
          border: none;
          background: transparent;
          color: #777;
          cursor: pointer;
          font-size: 13px;
        }

        /* FORGOT PASSWORD */
        .forgot {
          display: block;
          margin: 10px 0 19px auto;
          border: none;
          background: transparent;
          color: #444;
          cursor: pointer;
          text-align: right;
          font-size: 13px;
        }

        .forgot:hover {
          color: #8a33fd;
          text-decoration: underline;
        }

        /* SIGN IN */
        .signin {
          min-width: 145px;
          height: 44px;
          padding: 10px 23px;
          background: #8a33fd;
          border: none;
          border-radius: 7px;
          color: white;
          font-size: 15px;
          cursor: pointer;
        }

        .signin:hover {
          background: #7025d9;
        }

        .signin:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        /* ERROR */
        .error {
          padding: 11px;
          color: #d00000;
          background: #fff0f0;
          border: 1px solid #f4bcbc;
          border-radius: 6px;
          margin-bottom: 16px;
          font-size: 13px;
        }

        .bottom {
          margin-top: 17px;
          font-size: 13px;
          color: #555;
        }

        .bottom a {
          color: #444;
          text-decoration: underline;
        }

        .bottom a:hover {
          color: #8a33fd;
        }

        /* SHORT LAPTOP SCREENS */
        @media (min-width: 851px) and (max-height: 750px) {
          .form-panel {
            padding: 12px 7%;
          }

          .form-inner h1 {
            margin-bottom: 15px;
          }

          .social {
            margin-bottom: 10px;
            min-height: 40px;
            padding: 9px;
          }

          .divider {
            margin: 7px 0 14px;
          }

          .field {
            height: 42px;
            margin-bottom: 11px;
          }

          .forgot {
            margin: 5px 0 12px auto;
          }

          .signin {
            height: 42px;
          }

          .bottom {
            margin-top: 10px;
          }
        }

        /* TABLET AND MOBILE */
        @media (max-width: 850px) {
          .site {
            height: auto;
            min-height: 100vh;
            min-height: 100svh;
            overflow: visible;
          }

          .header {
            height: auto;
            min-height: 72px;
            flex-wrap: wrap;
            gap: 12px;
            padding: 12px 4%;
          }

          .logo {
            width: 130px;
            height: 48px;
            flex-basis: 130px;
          }

          .search {
            order: 3;
            width: 100%;
            min-width: 0;
            height: 46px;
            flex: 1 0 100%;
            padding: 0 14px;
          }

          .header-right {
            gap: 7px;
          }

          .lang {
            display: none;
          }

          .header-btn {
            min-width: 68px;
            height: 37px;
            padding: 0 10px;
            font-size: 12px;
          }

          .login-page {
            display: flex;
            flex-direction: column;
            height: auto;
            min-height: 0;
            flex: none;
            overflow: visible;
          }

          .visual {
            width: 100%;
            height: 190px;
            min-height: 190px;
            flex: 0 0 190px;
          }

          .form-panel {
            height: auto;
            min-height: 450px;
            padding: 40px 7%;
            overflow: visible;
          }

          .form-inner {
            max-width: 500px;
          }
        }

        @media (max-width: 480px) {
          .logo {
            width: 115px;
            height: 43px;
            flex-basis: 115px;
          }

          .visual {
            height: 165px;
            min-height: 165px;
            flex-basis: 165px;
          }

          .form-panel {
            padding: 32px 6%;
          }

          .form-inner h1 {
            font-size: 27px;
          }

          .social {
            font-size: 14px;
          }

          .field {
            height: 45px;
          }
        }
      `}</style>

      {/* HEADER */}
      <header className="header">
        <a href="/" className="logo" aria-label="Euphoria Home">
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

        <form className="search" onSubmit={handleSearch}>
          <span className="search-icon">⌕</span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search"
            aria-label="Search"
          />
          <button type="submit" aria-label="Search">
            ↵
          </button>
        </form>

        <nav className="header-right">
          <select
            className="lang"
            value={language}
            onChange={handleLanguageChange}
            aria-label="Language"
          >
            <option value="English (United States)">English (United States)</option>
            <option value="English (United Kingdom)">English (United Kingdom)</option>
            <option value="English (Australia)">English (Australia)</option>
          </select>

          <button className="header-btn active" type="button">
            Login
          </button>

          <button
            className="header-btn"
            type="button"
            onClick={() => {
              window.location.href = "/signup";
            }}
          >
            Sign Up
          </button>
        </nav>
      </header>

      {/* LOGIN CONTENT */}
      <section className="login-page">
        <div className="visual">
          <Image
            src="/images/auth/bert-b-rhNB41s-unsplash 1.png"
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

        <section className="form-panel">
          <div className="form-inner">
            <h1>Sign In Page</h1>

            <button
              className="social"
              type="button"
              onClick={() =>
                signIn("google", {
                  callbackUrl: "/",
                })
              }
            >
              <span className="google-mark">G</span>
              <span>Continue With Google</span>
            </button>

            <div className="divider">
              <span>OR</span>
            </div>

            {error && <div className="error" role="alert">{error}</div>}

            <form onSubmit={submit}>
              <label className="label" htmlFor="email">
                User name or email address
              </label>

              <input
                id="email"
                className="field"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                placeholder="Enter your email"
                required
              />

              <label className="label" htmlFor="password">
                Password
              </label>

              <div className="pass-wrap">
                <input
                  id="password"
                  className="field"
                  type={show ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  required
                />

                <button
                  className="show"
                  type="button"
                  onClick={() => setShow(!show)}
                  aria-label={show ? "Hide password" : "Show password"}
                >
                  {show ? "Hide" : "Show"}
                </button>
              </div>

              <button
                className="forgot"
                type="button"
                onClick={() => {
                  window.location.href =
                    `/reset-password?email=${encodeURIComponent(email)}`;
                }}
              >
                Forget your password
              </button>

              <button
                className="signin"
                type="submit"
                disabled={loading}
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>

            <div className="bottom">
              Don&apos;t have an account? <a href="/signup">Sign up</a>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}


"use client";

import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Suspense,
  useState,
  type FormEvent,
  type ChangeEvent,
} from "react";

function Content() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";

  const [show, setShow] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error" | "">("");
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("English (United States)");

  function handleSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const query = search.trim();
    if (query) router.push(`/?search=${encodeURIComponent(query)}`);
  }

  function handleLanguageChange(e: ChangeEvent<HTMLSelectElement>) {
    setLanguage(e.target.value);
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setMessageType("");

    if (!email) {
      setMessage("Email address is missing. Please restart password recovery.");
      setMessageType("error");
      return;
    }

    if (password.length < 8) {
      setMessage("Password must be at least 8 characters.");
      setMessageType("error");
      return;
    }

    if (password !== confirm) {
      setMessage("Passwords do not match.");
      setMessageType("error");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/password/reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      if (!response.ok) {
        setMessage(data.message || "Unable to update password.");
        setMessageType("error");
        return;
      }

      setMessage(data.message || "Password updated successfully.");
      setMessageType("success");
      window.setTimeout(() => router.push("/login"), 1200);
    } catch {
      setMessage("Unable to update password. Please try again.");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="cnp-site">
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

        .cnp-site {
          width: 100%;
          min-height: 100vh;
          min-height: 100svh;
          display: flex;
          flex-direction: column;
          background: #fff;
          color: #333;
          font-family: Arial, sans-serif;
          overflow-x: hidden;
        }

        /* HEADER */
        .cnp-header {
          width: 100%;
          min-height: 76px;
          flex: 0 0 76px;
          display: grid;
          grid-template-columns: 155px minmax(180px, 400px) auto;
          align-items: center;
          justify-content: space-between;
          column-gap: 24px;
          padding: 8px 4%;
          border-bottom: 1px solid #e5e5e5;
          background: #fff;
        }

        .cnp-logo {
          width: 155px;
          height: 58px;
          display: block;
          flex-shrink: 0;
          text-decoration: none;
        }

        .cnp-search {
          width: 100%;
          max-width: 400px;
          min-width: 0;
          height: 42px;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 0 14px;
          border: 1px solid #e5e5e5;
          border-radius: 7px;
          background: #f5f5f5;
        }

        .cnp-search-icon {
          flex: 0 0 auto;
          color: #777;
          font-size: 20px;
          line-height: 1;
        }

        .cnp-search input {
          width: 100%;
          min-width: 0;
          border: 0;
          outline: 0;
          background: transparent;
          color: #333;
          font-size: 14px;
        }

        .cnp-search button {
          flex: 0 0 auto;
          border: 0;
          background: transparent;
          color: #777;
          cursor: pointer;
          font-size: 17px;
        }

        .cnp-header-actions {
          min-width: 0;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          flex-wrap: nowrap;
          gap: 12px;
        }

        .cnp-language {
          width: 175px;
          max-width: 175px;
          min-width: 0;
          height: 40px;
          padding: 0 5px;
          border: 0;
          outline: 0;
          background: #fff;
          color: #333;
          font-size: 13px;
          cursor: pointer;
        }

        .cnp-header-btn {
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

        .cnp-header-btn:hover {
          background: #faf7ff;
        }

        .cnp-header-active {
          border-color: #8a33fd;
          background: #8a33fd;
          color: #fff;
        }

        .cnp-header-active:hover {
          background: #7025d9;
          color: #fff;
        }

        /* DESKTOP: 40% IMAGE / 60% FORM */
        .cnp-layout {
          width: 100%;
          flex: 1 0 auto;
          min-height: calc(100vh - 76px);
          min-height: calc(100svh - 76px);
          display: grid;
          grid-template-columns: 40% minmax(0, 60%);
          overflow: hidden;
        }

        .cnp-visual {
          position: relative;
          width: 100%;
          min-width: 0;
          min-height: 100%;
          overflow: hidden;
          background: #f5f1ed;
        }

        .cnp-form-panel {
          width: 100%;
          min-width: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 38px 7%;
          background: #fff;
          overflow-y: auto;
        }

        .cnp-form-inner {
          width: 100%;
          max-width: 470px;
          min-width: 0;
          margin: auto;
        }

        .cnp-form-inner h1 {
          margin: 0 0 20px;
          color: #333;
          font-size: clamp(27px, 2.4vw, 36px);
          font-weight: 800;
          line-height: 1.2;
        }

        .cnp-intro {
          margin: 0 0 27px;
          color: #777;
          font-size: 14px;
          line-height: 1.7;
          overflow-wrap: anywhere;
        }

        .cnp-intro strong {
          color: #333;
          font-weight: 600;
        }

        .cnp-label {
          display: block;
          margin: 0 0 8px;
          color: #444;
          font-size: 14px;
          font-weight: 600;
        }

        .cnp-pass-wrap {
          position: relative;
          width: 100%;
        }

        .cnp-field {
          display: block;
          width: 100%;
          min-width: 0;
          height: 46px;
          padding: 11px 14px;
          border: 1px solid #777;
          border-radius: 7px;
          outline: 0;
          background: #fff;
          color: #333;
          font-family: Arial, sans-serif;
          font-size: 15px;
        }

        .cnp-field:focus {
          border: 2px solid #8a33fd;
        }

        .cnp-pass-wrap .cnp-field {
          padding-right: 76px;
        }

        .cnp-show {
          position: absolute;
          top: 50%;
          right: 13px;
          transform: translateY(-50%);
          border: 0;
          background: transparent;
          color: #777;
          font-size: 13px;
          cursor: pointer;
        }

        .cnp-hint {
          margin: 7px 0 22px;
          color: #777;
          font-size: 12px;
        }

        .cnp-confirm-field {
          margin-bottom: 5px;
        }

        .cnp-error,
        .cnp-success {
          margin-top: 14px;
          padding: 11px;
          border-radius: 6px;
          font-size: 13px;
          line-height: 1.5;
          overflow-wrap: anywhere;
        }

        .cnp-error {
          border: 1px solid #f4bcbc;
          background: #fff0f0;
          color: #d00000;
        }

        .cnp-success {
          border: 1px solid #b9e5c5;
          background: #effbf2;
          color: #16803c;
        }

        .cnp-submit {
          width: 100%;
          min-height: 46px;
          margin-top: 20px;
          padding: 11px 16px;
          border: 0;
          border-radius: 7px;
          background: #8a33fd;
          color: #fff;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
        }

        .cnp-submit:hover {
          background: #7025d9;
        }

        .cnp-submit:disabled {
          opacity: .65;
          cursor: not-allowed;
        }

        .cnp-bottom {
          margin-top: 18px;
          font-size: 13px;
        }

        .cnp-bottom a {
          color: #444;
          text-decoration: underline;
        }

        .cnp-bottom a:hover {
          color: #8a33fd;
        }

        /* MEDIUM DESKTOP / TABLET */
        @media (max-width: 1100px) and (min-width: 851px) {
          .cnp-header {
            grid-template-columns: 130px minmax(160px, 1fr) auto;
            column-gap: 16px;
            padding-right: 3%;
            padding-left: 3%;
          }

          .cnp-logo {
            width: 130px;
            height: 50px;
          }

          .cnp-language {
            display: none;
          }

          .cnp-header-actions {
            gap: 8px;
          }

          .cnp-header-btn {
            min-width: 76px;
            padding: 0 9px;
            font-size: 13px;
          }

          .cnp-form-panel {
            padding-right: 6%;
            padding-left: 6%;
          }
        }

        /* MOBILE AND TABLET */
        @media (max-width: 850px) {
          .cnp-site {
            min-height: 100vh;
            min-height: 100svh;
            overflow: visible;
          }

          .cnp-header {
            min-height: 72px;
            height: auto;
            flex: 0 0 auto;
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            gap: 12px;
            padding: 12px 4%;
          }

          .cnp-logo {
            width: 130px;
            height: 48px;
          }

          .cnp-header-actions {
            margin-left: auto;
            gap: 7px;
          }

          .cnp-language {
            display: none;
          }

          .cnp-header-btn {
            min-width: 68px;
            height: 37px;
            padding: 0 10px;
            font-size: 12px;
          }

          .cnp-search {
            order: 3;
            width: 100%;
            max-width: none;
            flex: 1 0 100%;
          }

          .cnp-layout {
            display: flex;
            flex-direction: column;
            min-height: 0;
            flex: 1 0 auto;
            overflow: visible;
          }

          .cnp-visual {
            width: 100%;
            height: 190px;
            min-height: 190px;
            flex: 0 0 190px;
          }

          .cnp-form-panel {
            width: 100%;
            height: auto;
            min-height: 420px;
            padding: 35px 7%;
            overflow: visible;
          }

          .cnp-form-inner {
            max-width: 500px;
          }
        }

        /* SMALL MOBILE */
        @media (max-width: 480px) {
          .cnp-header {
            padding: 12px 4%;
            gap: 10px;
          }

          .cnp-logo {
            width: 115px;
            height: 43px;
          }

          .cnp-header-actions {
            gap: 6px;
          }

          .cnp-header-btn {
            min-width: 64px;
            height: 36px;
            padding: 0 8px;
            font-size: 12px;
          }

          .cnp-visual {
            height: 165px;
            min-height: 165px;
            flex-basis: 165px;
          }

          .cnp-form-panel {
            min-height: 400px;
            padding: 30px 6% 42px;
          }

          .cnp-form-inner h1 {
            font-size: 27px;
          }

          .cnp-intro {
            margin-bottom: 23px;
            font-size: 13px;
          }

          .cnp-field {
            height: 45px;
            font-size: 14px;
          }

          .cnp-submit {
            min-height: 45px;
            font-size: 14px;
          }
        }
      `}</style>

      {/* HEADER */}
      <header className="cnp-header">
        <a href="/" className="cnp-logo" aria-label="Euphoria Home">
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

        <form className="cnp-search" onSubmit={handleSearch}>
          <span className="cnp-search-icon">⌕</span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search"
            aria-label="Search"
          />
          <button type="submit" aria-label="Search">↵</button>
        </form>

        <nav className="cnp-header-actions">
          <select
            className="cnp-language"
            value={language}
            onChange={handleLanguageChange}
            aria-label="Language"
          >
            <option value="English (United States)">English (United States)</option>
            <option value="English (United Kingdom)">English (United Kingdom)</option>
            <option value="English (Australia)">English (Australia)</option>
          </select>

          <button
            type="button"
            className="cnp-header-btn"
            onClick={() => router.push("/login")}
          >
            Login
          </button>

          <button
            type="button"
            className="cnp-header-btn cnp-header-active"
            onClick={() => router.push("/signup")}
          >
            Sign Up
          </button>
        </nav>
      </header>

      {/* MAIN CONTENT */}
      <section className="cnp-layout">
        <div className="cnp-visual">
          <Image
            src="/images/auth/bert-b-rhNff6hB41s-unsplash 6.png"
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

        <section className="cnp-form-panel">
          <div className="cnp-form-inner">
            <h1>Create New Password</h1>

            <p className="cnp-intro">
              Create a new password for <strong>{email}</strong>.
            </p>

            <form onSubmit={submit}>
              <label className="cnp-label" htmlFor="new-password">
                New password
              </label>

              <div className="cnp-pass-wrap">
                <input
                  id="new-password"
                  className="cnp-field"
                  type={show ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  placeholder="Enter new password"
                  minLength={8}
                  required
                />

                <button
                  className="cnp-show"
                  type="button"
                  onClick={() => setShow((current) => !current)}
                  aria-label={show ? "Hide password" : "Show password"}
                >
                  {show ? "Hide" : "Show"}
                </button>
              </div>

              <p className="cnp-hint">Must be at least 8 characters.</p>

              <label className="cnp-label" htmlFor="confirm-password">
                Confirm password
              </label>

              <input
                id="confirm-password"
                className="cnp-field cnp-confirm-field"
                type={show ? "text" : "password"}
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                autoComplete="new-password"
                placeholder="Confirm your password"
                minLength={8}
                required
              />

              {message && (
                <div
                  className={messageType === "success" ? "cnp-success" : "cnp-error"}
                  role="status"
                >
                  {message}
                </div>
              )}

              <button className="cnp-submit" type="submit" disabled={loading}>
                {loading ? "Saving..." : "Create New Password"}
              </button>
            </form>

            <div className="cnp-bottom">
              <a href="/login">Back to Sign In</a>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}

export default function CreateNewPassword() {
  return (
    <Suspense
      fallback={
        <main className="cnp-loading">
          Loading...
          <style jsx>{`
            .cnp-loading {
              min-height: 100vh;
              display: flex;
              align-items: center;
              justify-content: center;
              font-family: Arial, sans-serif;
            }
          `}</style>
        </main>
      }
    >
      <Content />
    </Suspense>
  );
}

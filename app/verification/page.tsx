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
  const params = useSearchParams();

  const email = params.get("email") || "";
  const initialCode = params.get("code") || "";

  const [code, setCode] = useState(initialCode);
  const [message, setMessage] = useState("");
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

  async function verify(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const cleanCode = code.replace(/\D/g, "");
    if (!email) {
      setMessage("Email address is missing. Please restart password recovery.");
      setLoading(false);
      return;
    }
    if (cleanCode.length !== 6) {
      setMessage("Please enter the 6-digit verification code.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/password/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code: cleanCode }),
      });

      const data = await response.json();
      if (!response.ok) {
        setMessage(data.message || "Invalid verification code.");
        return;
      }

      router.push(`/create-new-password?email=${encodeURIComponent(email)}`);
    } catch {
      setMessage("Unable to verify code. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="verify-site">
      <style jsx global>{`
        * { box-sizing: border-box; }
        html, body { margin: 0; padding: 0; min-width: 320px; overflow-x: hidden; }
        body { font-family: Arial, sans-serif; }

        .verify-site {
          width: 100%;
          min-height: 100vh;
          min-height: 100svh;
          display: flex;
          flex-direction: column;
          background: #fff;
          color: #333;
          overflow-x: hidden;
        }

        /* HEADER */
        .verify-header {
          width: 100%;
          height: 76px;
          min-height: 76px;
          flex: 0 0 76px;
          display: flex;
          align-items: center;
          gap: 24px;
          padding: 8px 4%;
          border-bottom: 1px solid #e5e5e5;
          background: #fff;
        }

        .verify-logo {
          width: 155px;
          height: 58px;
          flex: 0 0 155px;
          display: block;
          text-decoration: none;
        }

        /* SEARCH: exact requested size */
        .verify-search {
          width: 184px;
          height: 46px;
          flex: 0 0 184px;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 48px;
          margin-left: auto;
          margin-right: auto;
          border: 1px solid #e5e5e5;
          border-radius: 8px;
          background: #f5f5f5;
          overflow: hidden;
        }

        .verify-search-icon {
          flex: 0 0 auto;
          color: #777;
          font-size: 17px;
          line-height: 1;
        }

        .verify-search input {
          width: 100%;
          min-width: 0;
          padding: 0;
          border: 0;
          outline: 0;
          background: transparent;
          color: #333;
          font-size: 13px;
        }

        .verify-search input::placeholder { color: #777; opacity: 1; }

        .verify-header-actions {
          display: flex;
          flex: 0 0 auto;
          align-items: center;
          justify-content: flex-end;
          gap: 10px;
        }

        .verify-language {
          width: 175px;
          max-width: 175px;
          height: 40px;
          padding: 0 5px;
          border: 0;
          outline: 0;
          background: #fff;
          color: #333;
          font-size: 13px;
          cursor: pointer;
        }

        .verify-header-button {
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

        .verify-header-button:hover { background: #faf7ff; }
        .verify-header-button.active { background: #8a33fd; color: #fff; }
        .verify-header-button.active:hover { background: #7025d9; }

        /* DESKTOP: 40% IMAGE / 60% FORM */
        .verify-layout {
          width: 100%;
          min-height: calc(100vh - 76px);
          min-height: calc(100svh - 76px);
          flex: 1 0 auto;
          display: grid;
          grid-template-columns: 40% minmax(0, 60%);
          overflow: hidden;
        }

        .verify-visual {
          position: relative;
          width: 100%;
          min-width: 0;
          min-height: 100%;
          overflow: hidden;
          background: #f5f1ed;
        }

        .verify-form-panel {
          width: 100%;
          min-width: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 8%;
          background: #fff;
        }

        .verify-form-inner { width: 100%; max-width: 470px; margin: auto; }

        .verify-form-inner h1 {
          margin: 0 0 18px;
          color: #333;
          font-size: clamp(28px, 2.4vw, 36px);
          font-weight: 800;
          line-height: 1.2;
        }

        .verify-intro {
          margin: 0 0 28px;
          color: #777;
          font-size: 14px;
          line-height: 1.7;
          overflow-wrap: anywhere;
        }

        .verify-intro strong { color: #333; font-weight: 600; }

        .verify-label {
          display: block;
          margin-bottom: 8px;
          color: #444;
          font-size: 14px;
          font-weight: 600;
        }

        .verify-code-field {
          display: block;
          width: 100%;
          height: 46px;
          padding: 0 14px;
          border: 1px solid #777;
          border-radius: 7px;
          outline: 0;
          background: #fff;
          color: #333;
          font-size: 22px;
          font-weight: 600;
          letter-spacing: 7px;
          text-align: center;
        }

        .verify-code-field:focus { border: 2px solid #8a33fd; }

        .verify-error {
          margin-top: 14px;
          padding: 11px;
          border: 1px solid #f4bcbc;
          border-radius: 6px;
          background: #fff0f0;
          color: #d00000;
          font-size: 13px;
          line-height: 1.5;
        }

        .verify-submit {
          width: 100%;
          min-height: 46px;
          margin-top: 20px;
          padding: 11px 16px;
          border: 0;
          border-radius: 8px;
          background: #8a33fd;
          color: #fff;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
        }

        .verify-submit:hover { background: #7025d9; }
        .verify-submit:disabled { opacity: .65; cursor: not-allowed; }

        /* TABLET */
        @media (max-width: 1100px) and (min-width: 851px) {
          .verify-header { gap: 14px; padding-right: 3%; padding-left: 3%; }
          .verify-logo { width: 130px; flex-basis: 130px; }
          .verify-language { display: none; }
          .verify-search { margin-left: auto; margin-right: auto; }
          .verify-header-actions { gap: 7px; }
          .verify-header-button { min-width: 72px; padding: 0 9px; font-size: 13px; }
          .verify-form-panel { padding-right: 6%; padding-left: 6%; }
        }

        /* MOBILE AND SMALL TABLET */
        @media (max-width: 850px) {
          .verify-site { min-height: 100vh; min-height: 100svh; overflow: visible; }
          .verify-header {
            height: auto;
            min-height: 72px;
            flex: 0 0 auto;
            flex-wrap: wrap;
            justify-content: space-between;
            gap: 12px;
            padding: 12px 4%;
          }
          .verify-logo { width: 130px; height: 48px; flex-basis: 130px; }
          .verify-header-actions { margin-left: auto; gap: 7px; }
          .verify-language { display: none; }
          .verify-header-button { min-width: 68px; height: 37px; padding: 0 10px; font-size: 12px; }
          .verify-search {
            order: 3;
            width: 184px;
            max-width: 100%;
            height: 46px;
            flex: 0 0 184px;
            margin: 0 auto;
          }
          .verify-layout { display: flex; flex-direction: column; min-height: 0; overflow: visible; }
          .verify-visual { width: 100%; height: 190px; min-height: 190px; flex: 0 0 190px; }
          .verify-form-panel { width: 100%; min-height: 390px; padding: 35px 7% 45px; }
          .verify-form-inner { max-width: 500px; }
        }

        @media (max-width: 480px) {
          .verify-header { padding: 12px 4%; gap: 10px; }
          .verify-logo { width: 115px; height: 43px; flex-basis: 115px; }
          .verify-header-actions { gap: 6px; }
          .verify-header-button { min-width: 64px; height: 36px; padding: 0 8px; font-size: 12px; }
          .verify-search { width: 184px; height: 46px; flex-basis: 184px; }
          .verify-visual { height: 165px; min-height: 165px; flex-basis: 165px; }
          .verify-form-panel { min-height: 360px; padding: 30px 6% 42px; }
          .verify-form-inner h1 { font-size: 27px; }
          .verify-intro { margin-bottom: 23px; font-size: 13px; }
        }
      `}</style>

      <header className="verify-header">
        <a href="/" className="verify-logo" aria-label="Euphoria Home">
          <Image
            src="/images/auth/Logo.png"
            alt="Euphoria Logo"
            width={180}
            height={65}
            priority
            style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "left center" }}
          />
        </a>

        <form className="verify-search" onSubmit={handleSearch}>
          <span className="verify-search-icon">⌕</span>
          <input
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search"
          />
        </form>

        <nav className="verify-header-actions">
          <select
            className="verify-language"
            value={language}
            onChange={handleLanguageChange}
            aria-label="Language"
          >
            <option value="English (United States)">English (United States)</option>
            <option value="English (United Kingdom)">English (United Kingdom)</option>
          </select>

          <button type="button" className="verify-header-button" onClick={() => router.push("/login")}>
            Login
          </button>
          <button type="button" className="verify-header-button active" onClick={() => router.push("/signup")}>
            Sign Up
          </button>
        </nav>
      </header>

      <section className="verify-layout">
        <div className="verify-visual">
          <Image
            src="/images/auth/bert-b-rhNff6hB41s-unsplash 5.png"
            alt="Euphoria fashion"
            fill
            priority
            sizes="(max-width: 850px) 100vw, 40vw"
            style={{ objectFit: "contain", objectPosition: "center center" }}
          />
        </div>

        <section className="verify-form-panel">
          <div className="verify-form-inner">
            <h1>Verification</h1>
            <p className="verify-intro">
              Enter the 6-digit verification code for <strong>{email}</strong>.
            </p>

            <form onSubmit={verify}>
              <label className="verify-label" htmlFor="verification-code">
                Verification code
              </label>
              <input
                id="verification-code"
                className="verify-code-field"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                placeholder="000000"
                required
              />

              {message && <div className="verify-error" role="alert">{message}</div>}

              <button className="verify-submit" type="submit" disabled={loading}>
                {loading ? "Verifying..." : "Verify"}
              </button>
            </form>
          </div>
        </section>
      </section>
    </main>
  );
}

export default function Verification() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh" }} />}>
      <Content />
    </Suspense>
  );
}

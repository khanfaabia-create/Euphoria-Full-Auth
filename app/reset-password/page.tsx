"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, type FormEvent, type ChangeEvent } from "react";

type MessageType = "success" | "error" | "";

export default function ResetPassword() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<MessageType>("");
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

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) {
      setMessage("Please enter your email address.");
      setMessageType("error");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/password/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: cleanEmail }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Unable to prepare reset. Please try again.");
        setMessageType("error");
        return;
      }

      if (data.devCode) {
        const code = String(data.devCode);
        setMessage(`Verification code: ${code}`);
        setMessageType("success");

        window.setTimeout(() => {
          window.location.href = `/check-email?email=${encodeURIComponent(cleanEmail)}&code=${encodeURIComponent(code)}`;
        }, 700);
      } else {
        setMessage(data.message || "Please check your email.");
        setMessageType("success");
      }
    } catch {
      setMessage("Unable to prepare reset. Please try again.");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="reset-page">
      <div className="reset-frame">
        {/* HEADER: Figma frame 1240 x 46, 34px from top */}
        <header className="reset-header">
          <a href="/" className="reset-logo" aria-label="Euphoria Home">
            <Image
              src="/images/auth/Logo.png"
              alt="Euphoria Logo"
              width={180}
              height={65}
              priority
              style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "left center" }}
            />
          </a>

          <form className="reset-search" onSubmit={handleSearch}>
            <span className="search-icon" aria-hidden="true">⌕</span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search"
              aria-label="Search"
            />
            <button type="submit" aria-label="Submit search">↵</button>
          </form>

          <nav className="reset-header-actions">
            <select
              className="reset-language"
              value={language}
              onChange={handleLanguageChange}
              aria-label="Language"
            >
              <option value="English (United States)">English (United States)</option>
              <option value="English (United Kingdom)">English (United Kingdom)</option>
              <option value="English (Australia)">English (Australia)</option>
            </select>
            <button type="button" className="header-login" onClick={() => router.push("/login")}>
              Login
            </button>
            <button type="button" className="header-signup" onClick={() => router.push("/signup")}>
              Sign Up
            </button>
          </nav>
        </header>

        {/* MAIN: centered 1240px Figma content frame */}
        <section className="reset-layout">
          <div className="reset-visual">
            <Image
              src="/images/auth/bert-b-rhNff6hB41s-unsplash 3.png"
              alt="Euphoria fashion"
              fill
              priority
              sizes="(max-width: 850px) 100vw, 48vw"
              style={{ objectFit: "cover", objectPosition: "center center" }}
            />
          </div>

          <section className="reset-form-panel">
            <div className="reset-form-inner">
              <h1>Reset Your Password</h1>
              <p className="reset-intro">
                Enter your email and we’ll send you a link to reset your password. Please check it.
              </p>

              <form onSubmit={submit}>
                <label className="reset-label" htmlFor="reset-email">Email</label>
                <input
                  id="reset-email"
                  className="reset-field"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                />

                {message && (
                  <div className={messageType === "success" ? "reset-success" : "reset-error"} role="status">
                    {message}
                  </div>
                )}

                <button className="reset-submit" type="submit" disabled={loading}>
                  {loading ? "Sending..." : "Send"}
                </button>
              </form>

              <a className="back-login" href="/login">Back to Login</a>
            </div>
          </section>
        </section>
      </div>

      <style jsx global>{`
        * { box-sizing: border-box; }
        html, body { margin: 0; padding: 0; width: 100%; min-width: 320px; overflow-x: hidden; }
        .reset-page {
          min-height: 100vh;
          min-height: 100svh;
          width: 100%;
          background: #fff;
          color: #333;
          font-family: Arial, sans-serif;
          overflow-x: hidden;
        }
        .reset-frame {
          width: min(1440px, 100%);
          min-height: 100vh;
          margin: 0 auto;
          padding-top: 34px;
        }
        /* Exact Figma header frame: 1240px max width, 46px high */
        .reset-header {
          width: min(1240px, calc(100% - 48px));
          height: 46px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          gap: 0;
          border-bottom: 1px solid #e5e5e5;
          background: #fff;
        }
        .reset-logo {
          display: block;
          flex: 0 0 112px;
          width: 112px;
          height: 46px;
          text-decoration: none;
        }
        /* Exact Search dimensions requested: 184 x 46px */
        .reset-search {
          flex: 0 0 184px;
          width: 184px;
          height: 46px;
          margin-left: 42px;
          padding: 12px 48px;
          display: flex;
          align-items: center;
          gap: 12px;
          border: 1px solid #e5e5e5;
          border-radius: 8px;
          background: #f6f6f6;
          overflow: hidden;
        }
        .reset-search .search-icon { flex: 0 0 auto; color: #777; font-size: 16px; line-height: 1; }
        .reset-search input {
          width: 100%; min-width: 0; padding: 0; border: 0; outline: 0;
          background: transparent; color: #333; font-size: 12px;
        }
        .reset-search input::placeholder { color: #777; }
        .reset-search button { display: none; }
        .reset-header-actions {
          margin-left: auto;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 18px;
          min-width: 0;
        }
        .reset-language {
          width: 176px; max-width: 176px; height: 46px; padding: 0 8px;
          border: 0; outline: 0; background: transparent; color: #444;
          font-size: 12px; cursor: pointer;
        }
        .header-login, .header-signup {
          width: 100px; height: 46px; flex: 0 0 100px; padding: 0 12px;
          border: 1px solid #8a33fd; border-radius: 8px;
          background: #fff; color: #8a33fd; font-size: 13px;
          font-weight: 600; white-space: nowrap; cursor: pointer;
        }
        .header-signup { background: #8a33fd; color: #fff; }
        .header-login:hover { background: #faf7ff; }
        .header-signup:hover { background: #7025d9; }

        .reset-layout {
          width: min(1240px, calc(100% - 48px));
          margin: 22px auto 0;
          min-height: 760px;
          display: grid;
          grid-template-columns: 48% minmax(0, 52%);
          overflow: hidden;
          background: #fff;
        }
        .reset-visual {
          position: relative;
          min-width: 0;
          min-height: 760px;
          overflow: hidden;
          background: #f5f1ed;
        }
        .reset-form-panel {
          min-width: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 56px 9%;
          background: #fff;
        }
        .reset-form-inner { width: 100%; max-width: 510px; min-width: 0; }
        .reset-form-inner h1 {
          margin: 0 0 12px; color: #333; font-size: 27px;
          line-height: 1.25; font-weight: 700;
        }
        .reset-intro {
          margin: 0 0 24px; color: #777; font-size: 12px; line-height: 1.65;
        }
        .reset-label {
          display: block; margin: 0 0 8px; color: #555;
          font-size: 12px; font-weight: 500;
        }
        .reset-field {
          display: block; width: 100%; height: 40px; padding: 0 13px;
          border: 1px solid #b9a0d7; border-radius: 6px; outline: 0;
          background: #fff; color: #333; font-family: Arial, sans-serif; font-size: 13px;
        }
        .reset-field:focus { border: 1px solid #8a33fd; box-shadow: 0 0 0 1px #8a33fd; }
        .reset-field::placeholder { color: #999; }
        .reset-error, .reset-success {
          margin-top: 10px; padding: 9px 11px; border-radius: 5px;
          font-size: 12px; line-height: 1.5; overflow-wrap: anywhere;
        }
        .reset-error { color: #c62828; background: #fff0f0; border: 1px solid #f1c3c3; }
        .reset-success { color: #16803c; background: #effbf2; border: 1px solid #b9e5c5; }
        .reset-submit {
          display: block; width: 120px; height: 40px; margin-top: 22px;
          border: 0; border-radius: 6px; background: #8a33fd; color: #fff;
          font-size: 13px; font-weight: 600; cursor: pointer;
        }
        .reset-submit:hover { background: #7025d9; }
        .reset-submit:disabled { opacity: .65; cursor: not-allowed; }
        .back-login {
          display: inline-block; margin-top: 10px; color: #555;
          font-size: 11px; text-decoration: underline;
        }
        .back-login:hover { color: #8a33fd; }

        @media (max-width: 1100px) and (min-width: 851px) {
          .reset-header { width: calc(100% - 48px); }
          .reset-search { margin-left: 20px; }
          .reset-header-actions { gap: 9px; }
          .reset-language { width: 150px; }
          .header-login, .header-signup { width: 84px; flex-basis: 84px; }
          .reset-layout { min-height: 680px; }
          .reset-visual { min-height: 680px; }
        }

        @media (max-width: 850px) {
          .reset-frame { padding-top: 18px; }
          .reset-header {
            width: calc(100% - 32px); height: auto; min-height: 46px;
            flex-wrap: wrap; justify-content: space-between; row-gap: 12px;
            padding-bottom: 12px;
          }
          .reset-logo { flex-basis: 112px; width: 112px; height: 46px; }
          .reset-header-actions { margin-left: auto; gap: 7px; }
          .reset-language { display: none; }
          .header-login, .header-signup { width: 76px; height: 38px; flex-basis: 76px; font-size: 12px; }
          .reset-search {
            order: 3; flex: 0 0 184px; width: 184px; height: 46px;
            margin: 0; padding: 12px 48px;
          }
          .reset-layout {
            width: calc(100% - 32px); margin-top: 16px;
            display: flex; flex-direction: column; min-height: 0; overflow: visible;
          }
          .reset-visual { width: 100%; height: 165px; min-height: 165px; flex: 0 0 165px; }
          .reset-form-panel { width: 100%; min-height: 390px; padding: 34px 7%; }
          .reset-form-inner { max-width: 520px; }
        }
        @media (max-width: 480px) {
          .reset-frame { padding-top: 12px; }
          .reset-header { width: calc(100% - 24px); }
          .reset-logo { width: 105px; flex-basis: 105px; height: 43px; }
          .header-login, .header-signup { width: 68px; flex-basis: 68px; height: 36px; padding: 0 6px; font-size: 11px; }
          .reset-header-actions { gap: 6px; }
          .reset-search { width: 184px; flex-basis: 184px; height: 46px; }
          .reset-layout { width: calc(100% - 24px); margin-top: 12px; }
          .reset-visual { height: 155px; min-height: 155px; flex-basis: 155px; }
          .reset-form-panel { min-height: 360px; padding: 28px 6%; }
          .reset-form-inner h1 { font-size: 24px; }
          .reset-intro { font-size: 12px; margin-bottom: 20px; }
        }
      `}</style>
    </main>
  );
}

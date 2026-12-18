"use client";
import { useEffect, useState } from "react";
import Link from "@/components/Link";
export function QuickPost({
  authenticated,
  configured,
}: {
  authenticated: boolean;
  configured: boolean;
}) {
  const [logged, setLogged] = useState(authenticated),
    [ready, setReady] = useState(false),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState(""),
    [success, setSuccess] = useState(false),
    [link, setLink] = useState(""),
    [caption, setCaption] = useState("");
  useEffect(() => {
    setReady(true);
    if ("serviceWorker" in navigator)
      navigator.serviceWorker
        .register("/quick-post/sw.js", { scope: "/quick-post" })
        .catch(() => {});
  }, []);
  async function login(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!configured || busy) return;
    const form = e.currentTarget;
    setBusy(true);
    setMessage("");
    try {
      const res = await fetch("/api/quick-post/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: new FormData(form).get("pin") }),
        signal: AbortSignal.timeout(15000),
      });
      const data = await res.json();
      if (res.ok) {
        setLogged(true);
        form.reset();
      } else setMessage(data.message);
    } catch {
      setMessage("No connection. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  async function post(e: React.FormEvent) {
    e.preventDefault();
    if (!configured || busy) return;
    setBusy(true);
    setMessage("");
    setSuccess(false);
    try {
      const res = await fetch("/api/quick-post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ link, caption }),
        signal: AbortSignal.timeout(25000),
      });
      const data = await res.json();
      if (res.status === 401) setLogged(false);
      setMessage(data.message);
      if (res.ok) {
        setSuccess(true);
        setLink("");
        setCaption("");
      }
    } catch {
      setMessage("No connection. Your link is still here. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  async function logout() {
    setBusy(true);
    setSuccess(false);
    try {
      const r = await fetch("/api/quick-post/logout", { method: "POST", signal: AbortSignal.timeout(15000) });
      if (r.ok) {
        setLogged(false);
        setLink("");
        setCaption("");
        setMessage("");
      } else setMessage("Could not sign out. Please try again.");
    } catch {
      setMessage("No connection. Please try signing out again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="quick-body">
      <div className="quick-card">
        <p className="quick-brand">KIRTI STAINLESS STEEL</p>
        <h1>{logged ? "Share an update." : "Welcome, Papa."}</h1>
        <p>
          {logged
            ? "Copy your Facebook or Instagram post link, paste it here and tap Post."
            : "Enter your PIN once. This phone will remember you for up to 90 days."}
        </p>
        {!configured && (
          <p className="notice">
            Quick Post setup is pending. It will be ready after the website
            accounts are connected.
          </p>
        )}
        {logged ? (
          <form method="post" onSubmit={post}>
            <div className="field">
              <label htmlFor="post-link">Paste your post link *</label>
              <input
                id="post-link"
                readOnly={busy}
                type="url"
                inputMode="url"
                placeholder="https://…"
                required
                maxLength={2048}
                value={link}
                onChange={(e) => setLink(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="post-caption">Caption (optional)</label>
              <textarea
                id="post-caption"
                readOnly={busy}
                placeholder="A few words about this update…"
                maxLength={1000}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
              />
            </div>
            <button className="button" disabled={!ready || busy || !configured}>
              {busy ? "Posting…" : "Post update →"}
            </button>
          </form>
        ) : (
          <form method="post" onSubmit={login}>
            <div className="field">
              <label htmlFor="pin">Your PIN</label>
              <input
                id="pin"
                name="pin"
                readOnly={busy}
                type="password"
                inputMode="numeric"
                pattern="[0-9]{8,20}"
                minLength={8}
                maxLength={20}
                autoComplete="current-password"
                required
              />
            </div>
            <button className="button" disabled={!ready || busy || !configured}>
              {busy ? "Signing in…" : "Sign in →"}
            </button>
          </form>
        )}
        <div aria-live="polite" role="status">
          {message && (
            <div className={success ? "quick-success" : "form-status"}>
              {success ? "✓ " : ""}
              {message}
            </div>
          )}
        </div>
        <details style={{ marginTop: 25 }}>
          <summary style={{ minHeight: 44 }}>
            Add this page to your phone
          </summary>
          <p>
            Android Chrome: ⋮ menu → Add to Home screen → Install. iPhone
            Safari: Share → Add to Home Screen → Add. Installation needs the
            live HTTPS website.
          </p>
        </details>
      </div>
      <div className="quick-bottom">
        <Link href="/">← View website</Link>
        {logged && (
          <button onClick={logout} disabled={busy}>
            Sign out
          </button>
        )}
      </div>
    </main>
  );
}

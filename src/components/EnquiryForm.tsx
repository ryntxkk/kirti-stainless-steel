"use client";
import { useEffect, useRef, useState } from "react";
import { whatsappLink } from "@/lib/catalog";
import { enquiryError, enquiryMessage, readEnquiry } from "@/lib/enquiry";
import Link from "@/components/Link";
export function EnquiryForm({ product = "", whatsapp }: { product?: string; whatsapp?: string }) {
  const [preparedWhatsApp, setPreparedWhatsApp] = useState<string | null>(null);
  const [status, setStatus] = useState(""),
    [busy, setBusy] = useState(false);
  const key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
  const sendLink = useRef<HTMLAnchorElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  useEffect(() => {
    if (preparedWhatsApp && !key) {
      sendLink.current?.focus({ preventScroll: true });
      sendLink.current?.scrollIntoView({ block: "nearest" });
    }
  }, [preparedWhatsApp, key]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget,
      data = new FormData(form);
    if (data.get("botcheck")) return;
    const enquiry = readEnquiry(data);
    const error = enquiryError(enquiry);
    if (error) {
      const field = form.elements.namedItem(error.field);
      if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
        field.setCustomValidity(error.message);
        field.reportValidity();
      }
      return;
    }
    const wa = whatsappLink(whatsapp, enquiryMessage(enquiry, new URL(window.location.href)));
    setPreparedWhatsApp(wa);
    if (!key && wa) {
      setStatus("Your enquiry is ready. Open WhatsApp and tap Send to share it with the shop.");
      return;
    }
    if (!key) {
      setStatus(
        "Online enquiries are not available yet. Please use the contact options shown on this page.",
      );
      return;
    }
    setBusy(true);
    setStatus("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: key,
          subject: "Kirti Stainless Steel — Product Enquiry",
          from_name: "Kirti Stainless Steel website",
          ...enquiry,
          botcheck: "",
        }),
        signal: AbortSignal.timeout(20000),
      });
      const result = await res.json();
      if (!res.ok || !result.success) throw Error();
      setStatus("Thank you. Your enquiry has been sent by email.");
      form.reset();
    } catch {
      setStatus(
        wa ? "Email failed. Try again or use the WhatsApp button above." : "Email failed. Please try again or contact the shop directly.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <form className="enquiry-form" method="post" onSubmit={submit} onChange={(event) => {
      const field = event.target;
      if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
        field.setCustomValidity("");
      }
      setPreparedWhatsApp(null);
      setStatus("");
    }}>
      <h2>Tell us what you need.</h2>
      <p>Share a few details and we can discuss your requirement.</p>
      {!key && (
        <p className="notice">
          {whatsapp ? "Fill in your details to prepare a WhatsApp enquiry. You send it from WhatsApp." : "Online enquiries will open soon. Please use the contact options alongside."}
        </p>
      )}
      <div className="form-grid">
        <div className="field">
          <label htmlFor="enquiry-name">Your name *</label>
          <input
            id="enquiry-name"
            name="name"
            required
            readOnly={busy}
            maxLength={100}
            autoComplete="name"
          />
        </div>
        <div className="field">
          <label htmlFor="enquiry-phone">Phone number *</label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            required
            readOnly={busy}
            maxLength={20}
            autoComplete="tel"
          />
        </div>
        <div className="field span-two">
          <label htmlFor="enquiry-product">Product or category</label>
          <input
            id="enquiry-product"
            name="product"
            readOnly={busy}
            defaultValue={product}
            maxLength={200}
          />
        </div>
        <div className="field span-two">
          <label htmlFor="enquiry-message">Your requirement *</label>
          <textarea
            id="enquiry-message"
            name="message"
            readOnly={busy}
            placeholder="Size, grade, quantity, finish, or your design idea…"
            minLength={10}
            maxLength={3000}
            required
          />
        </div>
      </div>
      <div className="honeypot" aria-hidden="true">
        <label>
          Leave this empty
          <input name="botcheck" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <p className="form-note">
        By sending, you agree that we may contact you about this enquiry. Read
        our{" "}
        <Link className="text-link" href="/privacy-policy">
          Privacy Policy
        </Link>
        .
      </p>
      <noscript><p>Enable JavaScript for this form or use the shop’s contact links.</p></noscript>
      <button className="button" disabled={!ready || busy || (!key && !whatsapp)}>
        {busy ? "Sending…" : key ? "Send enquiry by email" : "Prepare WhatsApp enquiry"}
      </button>
      {preparedWhatsApp && <a ref={sendLink} className="button outline" href={preparedWhatsApp} target="_blank" rel="noopener noreferrer">{key ? "Also send on WhatsApp" : "Open WhatsApp to send"}</a>}
      <div role="status" aria-live="polite">
        {status && <p className="form-status">{status}</p>}
      </div>
    </form>
  );
}

"use client";
import { useState } from "react";
import { whatsappLink } from "@/lib/catalog";
import Link from "@/components/Link";
export function EnquiryForm({ product = "", whatsapp }: { product?: string; whatsapp?: string }) {
  const [preparedWhatsApp, setPreparedWhatsApp] = useState<string | null>(null);
  const [status, setStatus] = useState(""),
    [busy, setBusy] = useState(false);
  const key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget,
      data = new FormData(form);
    if (data.get("botcheck")) return;
    const wa = whatsappLink(whatsapp, "Hello Kirti Stainless Steel,\nName: "+data.get("name")+"\nPhone: "+data.get("phone")+"\nProduct: "+data.get("product")+"\nRequirement: "+data.get("message")+"\nPage: "+window.location.href);
    setPreparedWhatsApp(wa);
    if (!key && wa) {
      setStatus("Your enquiry is ready. Tap below to open WhatsApp, then tap Send there.");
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
          name: data.get("name"),
          phone: data.get("phone"),
          product: data.get("product"),
          message: data.get("message"),
          botcheck: "",
        }),
        signal: AbortSignal.timeout(20000),
      });
      const result = await res.json();
      if (!res.ok || !result.success) throw Error();
      setStatus("Thank you. Your enquiry has been sent successfully.");
      form.reset();
    } catch {
      setStatus(
        "We could not send your enquiry. Please try again or contact us on WhatsApp.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <form className="enquiry-form" onSubmit={submit} onChange={() => { setPreparedWhatsApp(null); setStatus(""); }}>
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
            pattern={"[+0-9\\(\\) \\-]{7,20}"}
            maxLength={20}
            autoComplete="tel"
          />
        </div>
        <div className="field span-two">
          <label htmlFor="enquiry-product">Product or category</label>
          <input
            id="enquiry-product"
            name="product"
            defaultValue={product}
            maxLength={200}
          />
        </div>
        <div className="field span-two">
          <label htmlFor="enquiry-message">Your requirement *</label>
          <textarea
            id="enquiry-message"
            name="message"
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
      <button className="button" disabled={busy || (!key && !whatsapp)}>
        {busy ? "Sending…" : key ? "Send enquiry by email" : "Prepare WhatsApp enquiry"}
      </button>
      {preparedWhatsApp && <a className="button outline" href={preparedWhatsApp} target="_blank" rel="noopener noreferrer">{key ? "Also send on WhatsApp" : "Open WhatsApp to send"}</a>}
      <div role="status" aria-live="polite">
        {status && <p className="form-status">{status}</p>}
      </div>
    </form>
  );
}

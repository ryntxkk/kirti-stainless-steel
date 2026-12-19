import type { Metadata, Viewport } from "next";
import { siteUrl, isLive } from "@/lib/seo";
import "./globals.css";
import "./premium.css";
import "./updates.css";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kirti Stainless Steel | Fabrication & Wholesale in Patna",
    template: "%s | Kirti Stainless Steel",
  },
  description:
    "Explore stainless steel railings, balusters, pipes, fittings and fabrication categories in Patna, Bihar.",
  robots: { index: isLive, follow: isLive },
  // Public ownership proof supplied by Google Search Console, not an API secret.
  verification: { google: [
    "gUFIo5R7-mCZZkuMy2W4CcQ17wQ-QGjAsDFV--Rd4XA",
    "bcjXTR5KBpWx7nBQjU-NlUTrmsk6VAQocX0kqH9qwtY",
  ] },
  icons: { icon: "/icon.svg", apple: "/icons/icon-192.png" },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#142541",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}

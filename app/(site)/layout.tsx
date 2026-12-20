import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "Auto Import";

export const metadata: Metadata = {
  title: { default: siteName, template: `%s | ${siteName}` },
  description: "Import quality cars from abroad and track your shipment every step of the way.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP;
  return (
    <html lang="en">
      <body>
        <header className="header">
          <div className="container header-inner">
            <Link href="/" className="logo">{siteName}</Link>
            <nav className="nav">
              <Link href="/cars">Cars</Link>
              <Link href="/track">Track Shipment</Link>
              {whatsapp && (
                <a href={`https://wa.me/${whatsapp}`} className="btn btn-sm">WhatsApp us</a>
              )}
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="footer">
          <div className="container">© 2026 {siteName}. All rights reserved.</div>
        </footer>
      </body>
    </html>
  );
}

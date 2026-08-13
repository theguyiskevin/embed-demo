import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Embed Demo — Shared Components",
  description: "Demo: sharing React components between Next.js and Webflow via an embed script",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}

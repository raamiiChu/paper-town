import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Paper Town",
  description: "A pop-up paper town editor built with three.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant">
      <body className="antialiased">{children}</body>
    </html>
  );
}

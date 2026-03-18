import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Playground — Centralized Work Hub",
  description: "Find tools, workflows, and work from across the company",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

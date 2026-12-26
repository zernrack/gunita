import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gunita",
  description: "Let your words bloom. A Filipino-inspired memory garden.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

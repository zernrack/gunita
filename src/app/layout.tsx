import type { Metadata } from "next";
import "./globals.css";

const description =
  "Let your words bloom. Dearbloom is a Filipino-inspired memory garden.";

export const metadata: Metadata = {
  applicationName: "Dearbloom",
  title: "Dearbloom",
  description,
  openGraph: { siteName: "Dearbloom", title: "Dearbloom", description },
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

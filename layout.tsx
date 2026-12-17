
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Beast Skill",
  description: "Learn skills and build your future with The Beast Skill.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

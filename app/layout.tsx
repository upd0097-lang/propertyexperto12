import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Property Experto | Discover a Better Way Home",
  description: "A considered way to discover exceptional homes, spaces and property opportunities.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

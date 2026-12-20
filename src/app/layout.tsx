import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Thomas Hilditch | London Editorial Wedding & Event Photography",
  description:
    "Hitched Top Supplier & UAL-trained London wedding and event photographer (@thomasxphotography).",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500&family=Playfair+Display:ital,wght@0,400;0,500;1,400;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#7C2334] selection:text-[#FAF7F2]">{children}</body>
    </html>
  );
}

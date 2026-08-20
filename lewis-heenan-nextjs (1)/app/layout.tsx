import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lewis Heenan Training — Mobile Personal Training, North & North East London",
  description:
    "Creative personal training with Lewis Heenan. 1-to-1, group and online coaching across North and North East London. Ten years experience, fully mobile, equipment brought to you.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@300;500;600;700;800;900&family=Inter:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

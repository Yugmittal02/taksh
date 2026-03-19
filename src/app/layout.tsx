import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShikshaOS — Apna Coaching, Ab Digital | Digital Munshi for Teachers",
  description:
    "Attendance, Fees, Tests — Sab Kuch Ek Jagah. India ka #1 digital coaching management platform for Tier-2 city teachers. Free mein shuru karo!",
  keywords: [
    "coaching management",
    "digital munshi",
    "attendance tracker",
    "fee management",
    "RBSE coaching",
    "CBSE coaching",
    "Bharatpur coaching",
    "Rajasthan tuition",
    "online tutor finder",
  ],
  openGraph: {
    title: "ShikshaOS — Apna Coaching, Ab Digital",
    description: "Attendance, Fees, Tests — Sab Kuch Ek Jagah",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi-IN" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#FF6B35" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body
        className="min-h-full flex flex-col"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}

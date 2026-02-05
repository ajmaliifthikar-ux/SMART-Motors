import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Smart Motor | Premium European Car Service in Abu Dhabi",
  description:
    "Smart Motor is Abu Dhabi's premier service center for luxury European vehicles. Specialized in Mercedes, BMW, Audi, Porsche, Range Rover & Bentley. 20+ years experience.",
  keywords: [
    "car service Abu Dhabi",
    "Mercedes service",
    "BMW service",
    "Audi service",
    "Porsche service",
    "Range Rover service",
    "Bentley service",
    "PPF installation",
    "ceramic coating",
    "window tinting",
    "auto detailing",
    "European car repair",
    "Musaffah",
  ],
  authors: [{ name: "Smart Motor" }],
  openGraph: {
    title: "Smart Motor | Premium European Car Service",
    description:
      "Abu Dhabi's premier service center for luxury European vehicles. 20+ years of excellence.",
    type: "website",
    locale: "en_AE",
    siteName: "Smart Motor",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Open+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}

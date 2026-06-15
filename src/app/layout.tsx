import type { Metadata } from "next";
import "./globals.css";
import RootLayoutClient from "@/components/layout/RootLayoutClient";

export const metadata: Metadata = {
  title: "Doktor Mimarlık | Ultra Premium Architecture",
  description:
    "Doktor Mimarlık — Geleceğin yapılarını tasarlıyoruz. Ultra lüks mimari projeler, yenilikçi tasarım anlayışı ve kusursuz estetik.",
  keywords: [
    "mimarlık",
    "mimari tasarım",
    "lüks mimari",
    "modern mimarlık ofisi",
    "doktor mimarlık",
    "premium architecture",
  ],
  authors: [{ name: "Doktor Mimarlık" }],
  openGraph: {
    title: "Doktor Mimarlık | Ultra Premium Architecture",
    description: "Geleceğin yapılarını tasarlıyoruz.",
    type: "website",
    locale: "tr_TR",
    siteName: "Doktor Mimarlık",
  },
  twitter: {
    card: "summary_large_image",
    title: "Doktor Mimarlık | Ultra Premium Architecture",
    description: "Geleceğin yapılarını tasarlıyoruz.",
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
    <html lang="tr" className="antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="bg-black text-text-primary font-sans" style={{ minHeight: '100vh' }}>
        <RootLayoutClient>{children}</RootLayoutClient>
      </body>
    </html>
  );
}

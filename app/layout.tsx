import type { Metadata } from "next";
import "./globals.css";

const title = "Sai Amartya — Software & entrepreneurship";
const description =
  "I’m Sai Amartya, an IB student and Software Engineer building frontier agentic AI at Aside (YC F25). Explore my work on TidalTasks, High Agency and e-commerce.";

export const metadata: Metadata = {
  metadataBase: new URL("https://saiamartya.vercel.app"),
  title,
  description,
  keywords: [
    "Sai Amartya",
    "Aside",
    "Context Awareness",
    "YC F25",
    "TidalTasks",
    "High Agency",
    "E-commerce",
    "FBLA NLC 2026",
    "AI agents",
    "Software Engineer",
    "Kitchener Ontario",
    "Cameron Heights",
  ],
  authors: [{ name: "Sai Amartya Balamurugan Lakshmipraba" }],
  creator: "Sai Amartya Balamurugan Lakshmipraba",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Sai Amartya",
    type: "profile",
    locale: "en_CA",
    images: [
      {
        url: "/fbla/fbla-portrait-glass-trophy.jpg",
        width: 1600,
        height: 1067,
        alt: "Sai Amartya holding the FBLA National Leadership Conference glass award.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/fbla/fbla-portrait-glass-trophy.jpg"],
  },
  icons: {
    icon: "/robot.svg",
  },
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

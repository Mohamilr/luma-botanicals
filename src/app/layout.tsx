import type { Metadata } from "next";
import { Work_Sans } from "next/font/google";
import "./globals.css";

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Luma Botanicals | Organic Skincare",
  description:
    "A premium organic skincare landing page built with Next.js, TypeScript, and Tailwind CSS.",
  openGraph: {
    title: "Luma Botanicals | Organic Skincare",
    description:
      "A premium organic skincare landing page built with Next.js, TypeScript, and Tailwind CSS.",
    type: "website",
    images: [
      {
        url: "https://res.cloudinary.com/dvbwpicno/image/upload/v1783447168/Upwork%20apps/Luma/yjfowqmeoz0vqtjzdqgy.png",
        alt: "Luma Botanicals organic skincare collection",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Luma Botanicals | Organic Skincare",
    description:
      "A premium organic skincare landing page built with Next.js, TypeScript, and Tailwind CSS.",
    images: [
      "https://res.cloudinary.com/dvbwpicno/image/upload/v1783447168/Upwork%20apps/Luma/yjfowqmeoz0vqtjzdqgy.png",
    ],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={workSans.variable}>
      <body>{children}</body>
    </html>
  );
}

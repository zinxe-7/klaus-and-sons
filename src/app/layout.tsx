import type { Metadata } from "next";
import { Poppins, Open_Sans } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Klaus & Sons | Plumbing, Heating & Air Conditioning Since 1973",
  description: "Experience the precision of a master technician. 24/7 emergency support, licensed expertise, and a 4.9★ Google rating.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${poppins.variable} ${openSans.variable} antialiased`}
    >
      <body className="bg-background text-on-surface font-body-md overflow-x-hidden min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}

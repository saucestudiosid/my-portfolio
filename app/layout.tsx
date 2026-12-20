import type { Metadata } from "next";
import { Poppins, Newsreader } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

// Variable font, jadi weight bold asli tersedia (bukan faux bold)
const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ilham | Portfolio",
  description: "Portfolio Ilham",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${poppins.variable} ${serif.variable} scroll-smooth`}
    >
      <body className="bg-[#131114] antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  );
}

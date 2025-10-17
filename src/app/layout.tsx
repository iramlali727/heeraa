import Footer from "@/components/footer";
import "./globals.css";


import Navbar from "@/components/navbar";
import { Metadata } from "next";

export const metadata :Metadata= {
  title: "Gahhoon - Modest Fashion",
  description: "Elegant Burqas & Abayas for modern women",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#0a0a0a] text-white font-sans">
        <Navbar />
        <main className="pt-24 min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

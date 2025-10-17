"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        
        {/* gahhoon*/}
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-2xl font-bold text-accent tracking-wide mx-auto"
        >
          GAHHOON
        </motion.h1>

        {/* Right Side Links */}
        <div className="flex gap-6 text-gray-200 text-sm font-medium absolute right-6">
          <Link href="/" className="hover:text-accent transition">Home</Link>
          <Link href="/about" className="hover:text-accent transition">About</Link>
          <Link href="/contact" className="hover:text-accent transition">Contact</Link>
        </div>
      </div>
    </nav>
  );
}

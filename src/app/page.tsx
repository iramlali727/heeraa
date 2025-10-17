"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const products = [
  {
    id: "classic-black",
    name: "Classic Black Burqa",
    image: "black.jpg",
    description:
      "A timeless black burqa made from soft, breathable fabric — perfect for everyday wear.",
  },
  {
    id: "golden-trim",
    name: "Elegant Golden Trim Abaya",
    image: "golden.jpeg",
    description:
      "Premium abaya with golden embroidery — elegance meets modesty.",
  },
  {
    id: "modern-collection",
    name: "Modern Modesty Collection",
    image: "abaya.webp",
    description:
      "A modern design for confident women, blending comfort and style.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section
        className="relative h-[80vh] bg-cover bg-center flex flex-col justify-center items-center text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1615461066841-05ad1f6d3e5b?w=1200')",
        }}
      >
        <div className="absolute inset-0 bg-blue/60" />
        <div className="relative z-10 px-6">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-bold text-accent mb-4"
          >
            Embrace Modesty with Grace
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg text-darkblue-200"
          >
            Discover the elegance of Gahhoon — Burqas & Abayas made for modern women.
          </motion.p>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold text-accent text-center mb-10">
          Featured Collection
        </h2>
        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-8">
          {products.map((p, i) => (
            <Link key={p.id} href={`/product/${p.id}`}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-black/30 border border-accent rounded-xl overflow-hidden shadow-lg cursor-pointer"
              >
                <img src={p.image} alt={p.name} className="w-full h-72 object-cover" />
                <div className="p-4 text-center">
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

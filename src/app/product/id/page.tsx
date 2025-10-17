import { notFound } from "next/navigation";

const products = [
  {
    id: "classic-black",
    name: "Classic Black Burqa",
    image: "https://images.unsplash.com/photo-1620411030301-8ce2c7bd8ffb?w=800",
    description:
      "The Classic Black Burqa is designed with comfort, elegance, and modesty in mind. Made with lightweight, breathable fabric that flows gracefully.",
  },
  {
    id: "golden-trim",
    name: "Elegant Golden Trim Abaya",
    image: "https://images.unsplash.com/photo-1603145733146-27d482d0067b?w=800",
    description:
      "An elegant black abaya with delicate golden trim detailing, offering a luxurious yet modest look perfect for any occasion.",
  },
  {
    id: "modern-collection",
    name: "Modern Modesty Collection",
    image: "https://images.unsplash.com/photo-1574701148212-5d9dc89b41d4?w=800",
    description:
      "Designed for the modern woman, this collection blends traditional modesty with a contemporary silhouette, ensuring confidence and comfort.",
  },
];

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);
  if (!product) return notFound();

  return (
    <section className="max-w-5xl mx-auto py-20 px-6 text-center">
      <img
        src={product.image}
        alt={product.name}
        className="w-full max-h-[500px] object-cover rounded-xl border border-accent mb-8"
      />
      <h1 className="text-4xl font-bold text-accent mb-4">{product.name}</h1>
      <p className="text-gray-300 text-lg leading-relaxed mb-6">
        {product.description}
      </p>
      <button className="bg-accent text-black font-semibold py-3 px-8 rounded-md hover:bg-yellow-400 transition">
        Buy Now
      </button>
    </section>
  );
}

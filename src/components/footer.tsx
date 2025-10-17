import { FaWhatsapp, FaFacebookF, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black/80 border-t border-gray-800 py-8 text-center text-gray-300">
      <div className="flex justify-center gap-6 mb-4">
        <a
          href="https://wa.me/923001234567"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-accent transition"
        >
          <FaWhatsapp size={24} />
        </a>
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-accent transition"
        >
          <FaFacebookF size={24} />
        </a>
        <a
          href="https://twitter.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-accent transition"
        >
          <FaTwitter size={24} />
        </a>
      </div>
      <p className="text-sm text-gray-500">
        © {new Date().getFullYear()} Gahhoon. All Rights Reserved.
      </p>
    </footer>
  );
}

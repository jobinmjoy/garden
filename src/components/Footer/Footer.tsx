import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-green-900 text-white py-10 px-6 md:px-20">

      <div className="grid md:grid-cols-4 gap-6">

        {/* Brand */}
        <div>
          <h2 className="text-xl font-bold">Pro Verde 🌿</h2>
          <p className="text-sm mt-2">
            Eco-friendly garden solutions.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-semibold">Quick Links</h3>
          <ul className="mt-2 text-sm space-y-1">
            <li>Home</li>
            <li>Products</li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="font-semibold">Support</h3>
          <ul className="mt-2 text-sm space-y-1">
            <li>FAQ</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Social */}
        <div className="flex gap-4">
          <Facebook />
          <Instagram />
          <Twitter />
        </div>

      </div>

      <p className="text-center text-sm mt-6">
        © 2026 Pro Verde Garden
      </p>

    </footer>
  );
}

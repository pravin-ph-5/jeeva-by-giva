import { Sparkles } from "lucide-react";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        <div className="flex items-center gap-2">
          <Sparkles className="text-yellow-500" />
          <h1 className="text-xl font-bold tracking-wider">
            JEEVA
          </h1>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm">
          <a href="#problem" className="hover:text-yellow-500 transition">
            Problem
          </a>

          <a href="#stylist" className="hover:text-yellow-500 transition">
            AI Stylist
          </a>

          <a href="#collections" className="hover:text-yellow-500 transition">
            Collections
          </a>

          <a href="#roadmap" className="hover:text-yellow-500 transition">
            Roadmap
          </a>
        </nav>

        <a
          href="#stylist"
          className="bg-yellow-500 text-black px-5 py-2 rounded-full font-semibold hover:scale-105 transition"
        >
          Try AI Stylist
        </a>

      </div>
    </header>
  );
}
"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-6 py-4">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 border-2 border-black rounded-full flex items-center justify-center">
            <span className="text-lg font-bold">⟳</span>
          </div>
          <span className="text-lg md:text-xl font-bold tracking-tight">
            blogger
          </span>
        </div>

        {/* Desktop Button */}
        <div className="hidden md:block">
          <Link href="/get-started">
            <button className="relative px-5 py-2 border-2 border-black font-medium bg-white hover:bg-black hover:text-white transition">
              Get started →
              <span className="absolute top-1 left-1 w-full h-full border-2 border-black -z-10"></span>
            </button>
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="w-6 h-0.5 bg-black"></span>
          <span className="w-6 h-0.5 bg-black"></span>
          <span className="w-6 h-0.5 bg-black"></span>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-4">
          <Link href="/get-started">
            <button className="w-full relative px-5 py-2 border-2 border-black  font-medium bg-white hover:bg-black hover:text-white transition">
              Get started →
              <span className="absolute top-1 left-1 w-full h-full border-2 border-black -z-10"></span>
            </button>
          </Link>
        </div>
      )}
    </header>
  );
}
"use client";
import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full glass z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="text-xl font-bold text-yellow-400">
            🎓 GGHS Bhawana
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-6">
            <Link href="/" className="hover:text-yellow-400">Home</Link>
            <Link href="/about" className="hover:text-yellow-400">About</Link>
            <Link href="/products" className="hover:text-yellow-400">Products</Link>
            <Link href="/contact" className="hover:text-yellow-400">Contact</Link>
            <Link href="/admin/login" className="text-yellow-400">Admin</Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden py-4 space-y-2">
            <Link href="/" className="block py-2">Home</Link>
            <Link href="/about" className="block py-2">About</Link>
            <Link href="/products" className="block py-2">Products</Link>
            <Link href="/contact" className="block py-2">Contact</Link>
            <Link href="/admin/login" className="block py-2 text-yellow-400">Admin</Link>
          </div>
        )}
      </div>
    </nav>
  );
}
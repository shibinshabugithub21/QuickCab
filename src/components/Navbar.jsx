import React, { useState } from "react";
import { Menu, X } from "lucide-react"; // For icons (auto installed with Vite if not: npm i lucide-react)

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 w-[90%] max-w-6xl bg-[#f5a623] rounded-2xl shadow-lg flex items-center justify-between px-8 py-4 z-50">
      {/* Logo Section */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-black text-[#f5a623] font-extrabold">
          Q
        </div>
        <div>
          <h1 className="font-extrabold text-lg text-black">QuickCab</h1>
          <p className="text-xs text-gray-800 font-medium">
            Fast • Safe • Affordable
          </p>
        </div>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-6 font-semibold">
        <a href="#services" className="text-black hover:text-white transition">
          Services
        </a>
        <a href="#fleet" className="text-black hover:text-white transition">
          Fleet
        </a>
        <a href="#how" className="text-black hover:text-white transition">
          How it works
        </a>
        <a href="#contact" className="text-black hover:text-white transition">
          Contact
        </a>
        <a
          href="#book"
          className="bg-black text-[#f5a623] px-4 py-2 rounded-lg font-bold hover:bg-white hover:text-black transition"
        >
          Book now
        </a>
      </nav>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-black focus:outline-none"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="absolute top-20 left-0 w-full bg-[#f5a623] shadow-lg rounded-b-2xl flex flex-col items-center gap-4 py-6 font-semibold md:hidden">
          <a
            href="#services"
            className="text-black hover:text-white transition"
            onClick={() => setMenuOpen(false)}
          >
            Services
          </a>
          <a
            href="#fleet"
            className="text-black hover:text-white transition"
            onClick={() => setMenuOpen(false)}
          >
            Fleet
          </a>
          <a
            href="#how"
            className="text-black hover:text-white transition"
            onClick={() => setMenuOpen(false)}
          >
            How it works
          </a>
          <a
            href="#contact"
            className="text-black hover:text-white transition"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </a>
          <a
            href="#book"
            className="bg-black text-[#f5a623] px-5 py-2 rounded-lg font-bold hover:bg-white hover:text-black transition"
            onClick={() => setMenuOpen(false)}
          >
            Book now
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;


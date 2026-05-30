import React, { useState } from "react";
import { Menu, X, ShoppingBag } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 backdrop-blur-md bg-white/70 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-bold tracking-wider text-neutral-900">
              CRAVE<span className="text-amber-500">.</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8 font-medium text-neutral-600">
            <a href="#home" className="hover:text-amber-500 transition-colors">
              Home
            </a>
            <a href="#menu" className="hover:text-amber-500 transition-colors">
              Menu
            </a>
            <a href="#about" className="hover:text-amber-500 transition-colors">
              Our Story
            </a>
            <button className="bg-neutral-900 text-white px-5 py-2.5 rounded-full flex items-center gap-2 hover:bg-amber-500 transition-all transform hover:scale-105 shadow-sm">
              <ShoppingBag size={18} />
              <span>Order Now</span>
            </button>
          </div>

          {/* Mobile Button */}
          <div className="md:hidden flex items-center gap-4">
            <button className="p-2 text-neutral-700">
              <ShoppingBag size={22} />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-neutral-700"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-lg border-b border-gray-200 absolute w-full left-0 px-4 pt-2 pb-6 space-y-4 shadow-xl animate-fadeIn">
          <a
            href="#home"
            className="block text-lg font-medium text-neutral-800"
            onClick={() => setIsOpen(false)}
          >
            Home
          </a>
          <a
            href="#menu"
            className="block text-lg font-medium text-neutral-800"
            onClick={() => setIsOpen(false)}
          >
            Menu
          </a>
          <a
            href="#about"
            className="block text-lg font-medium text-neutral-800"
            onClick={() => setIsOpen(false)}
          >
            Our Story
          </a>
          <button className="w-full bg-neutral-900 text-white py-3 rounded-xl flex items-center justify-center gap-2 font-medium">
            <ShoppingBag size={18} />
            <span>Order Now</span>
          </button>
        </div>
      )}
    </nav>
  );
}

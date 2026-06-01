'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-midnight/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-20">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="text-2xl font-display font-semibold text-aurum">
            Aravelle
          </Link>

          {/* Desktop Menu */}
          <div className="hidden gap-8 md:flex">
            <Link href="/" className="text-sm text-slate-300 transition hover:text-white">
              Home
            </Link>
            <Link href="#characters" className="text-sm text-slate-300 transition hover:text-white">
              Characters
            </Link>
            <Link href="/world-map" className="text-sm text-slate-300 transition hover:text-white">
              World Map
            </Link>
            <Link href="#magic" className="text-sm text-slate-300 transition hover:text-white">
              Magic
            </Link>
            <Link href="/contact" className="text-sm text-slate-300 transition hover:text-white">
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden"
            aria-label="Toggle menu"
          >
            <div className="space-y-1">
              <div className={`h-0.5 w-6 bg-white transition ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <div className={`h-0.5 w-6 bg-white transition ${isOpen ? 'opacity-0' : ''}`} />
              <div className={`h-0.5 w-6 bg-white transition ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="border-t border-white/10 pb-4 md:hidden">
            <Link href="/" className="block py-2 text-sm text-slate-300 transition hover:text-white">
              Home
            </Link>
            <Link href="#characters" className="block py-2 text-sm text-slate-300 transition hover:text-white">
              Characters
            </Link>
            <Link href="/world-map" className="block py-2 text-sm text-slate-300 transition hover:text-white">
              World Map
            </Link>
            <Link href="#magic" className="block py-2 text-sm text-slate-300 transition hover:text-white">
              Magic
            </Link>
            <Link href="/contact" className="block py-2 text-sm text-slate-300 transition hover:text-white">
              Contact
            </Link>
          </motion.div>
        )}
      </div>
    </nav>
  );
}

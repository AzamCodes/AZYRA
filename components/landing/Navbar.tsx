'use client';

import Link from 'next/link';
import { TextAlignStart, X } from 'lucide-react';
import { useState, useRef } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (current) => {
    const direction = current > lastScrollY.current ? 'down' : 'up';
    if (direction === 'down' && current > 100) setVisible(false);
    if (direction === 'up') setVisible(true);
    lastScrollY.current = current;
  });

  return (
    <>
      {/* ---- Animated Navbar ---- */}
      <motion.header
        animate={{
          y: visible ? 0 : -120,
          scale: visible ? 1 : 0.94,
        }}
        initial={{ y: 0, scale: 1 }}
        transition={{
          duration: 0.4,
          ease: [0.25, 0.46, 0.45, 0.94], // Custom smooth ease
        }}
        className={`fixed inset-x-0 top-4  z-50 `}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl bg-black/80 px-6 py-4 text-white/75 shadow-lg backdrop-blur-md transition-shadow duration-300">
          {/* Logo */}
          <div className="font-sans text-5xl font-bold tracking-widest text-white">
            AZYRA
          </div>

          {/* Desktop Nav */}
          <nav className="hidden items-center space-x-6 text-sm md:flex">
            <Link href="/tools" className="hover:text-white transition-colors">
              Tools
            </Link>
            <Link href="/affiliate" className="hover:text-white transition-colors">
              Affiliate
            </Link>
            <Link
              href="/signin"
              className="rounded-full bg-white/10 px-4 py-1.5 hover:bg-white/20 transition"
            >
              Sign In
            </Link>
            <Link
              href="/get-access"
              className="rounded-full bg-gradient-to-r from-purple-600 to-blue-500 px-5 py-2 text-sm font-semibold text-white hover:opacity-90 transition"
            >
              Get Full Access
            </Link>
          </nav>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <TextAlignStart size={24} />}
          </button>
        </div>
      </motion.header>

      {/* ---- Mobile Menu (Slide In) ---- */}
      {isOpen && (
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -30, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-x-0 top-20 z-40 mx-4 rounded-2xl bg-gradient-to-br from-[#1a1a2e] to-[#3a0ca3]/80 p-6 text-white shadow-xl md:hidden"
        >
          <nav className="flex flex-col space-y-4 text-center">
            <Link href="/tools" onClick={() => setIsOpen(false)}>Tools</Link>
            <Link href="/affiliate" onClick={() => setIsOpen(false)}>Affiliate</Link>
            <Link href="/signin" onClick={() => setIsOpen(false)}>Sign In</Link>
            <Link
              href="/get-access"
              className="rounded-full bg-gradient-to-r from-purple-600 to-blue-500 px-5 py-2 text-sm font-semibold text-white"
              onClick={() => setIsOpen(false)}
            >
              Get Full Access
            </Link>
          </nav>
        </motion.div>
      )}
    </>
  );
};

export default Navbar;
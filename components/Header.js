"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

const NAV = [
  { href: "/men", label: "Men" },
  { href: "/women", label: "Women" },
  { href: "/kids", label: "Kids" },
];

export default function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      {/* Announcement marquee */}
      <div className="overflow-hidden bg-ink text-white">
        <div className="flex w-max animate-marquee whitespace-nowrap py-2 text-xs font-medium tracking-wide">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="flex">
              <span className="px-8">FREE SHIPPING ON ORDERS OVER ₹999</span>
              <span className="px-8">EXTRA 10% OFF ON FIRST ORDER · CODE: FASHIONLY10</span>
              <span className="px-8">NEW SEASON DROPS EVERY WEEK</span>
              <span className="px-8">EASY 30-DAY RETURNS</span>
            </span>
          ))}
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-neutral-200 bg-white/95 backdrop-blur">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          {/* Mobile menu button */}
          <button
            aria-label="Toggle menu"
            className="lg:hidden"
            onClick={() => setOpen((o) => !o)}
          >
            <Bars />
          </button>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-1">
            <span className="text-2xl font-extrabold tracking-tight">
              Fashion<span className="text-brand">ly</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-8 lg:flex">
            <Link href="/" className="text-sm font-semibold uppercase tracking-wide hover:text-brand">
              Home
            </Link>
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="text-sm font-semibold uppercase tracking-wide hover:text-brand"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          {/* Search (desktop) */}
          <div className="hidden flex-1 max-w-xs items-center gap-2 rounded-full bg-neutral-100 px-4 py-2 md:flex">
            <SearchIcon />
            <input
              type="text"
              placeholder="Search for products, brands..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-neutral-400"
            />
          </div>

          {/* Cart */}
          <Link href="/cart" className="relative flex items-center" aria-label="Cart">
            <BagIcon />
            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-[11px] font-bold text-white">
                {count}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile nav drawer */}
        {open && (
          <nav className="border-t border-neutral-200 bg-white lg:hidden">
            <div className="container-page flex flex-col py-3">
              <Link href="/" onClick={() => setOpen(false)} className="py-2 font-semibold uppercase">
                Home
              </Link>
              {NAV.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="py-2 font-semibold uppercase"
                >
                  {n.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

function BagIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}
function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}
function Bars() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

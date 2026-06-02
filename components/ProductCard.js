"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { discountPct } from "@/lib/products";

const tagStyles = {
  TRENDING: "bg-brand text-white",
  BESTSELLER: "bg-ink text-white",
  NEW: "bg-emerald-600 text-white",
  PREMIUM: "bg-gold text-white",
};

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const off = discountPct(product.price, product.mrp);

  const quickAdd = (e) => {
    e.preventDefault();
    addItem({
      product,
      size: product.sizes[Math.floor(product.sizes.length / 2)],
      color: product.colors[0],
      qty: 1,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <Link
      href={`/product/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition hover:shadow-lg"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width:768px) 50vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        {product.tag && (
          <span
            className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${
              tagStyles[product.tag] || "bg-ink text-white"
            }`}
          >
            {product.tag}
          </span>
        )}
        {off > 0 && (
          <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-brand">
            {off}% OFF
          </span>
        )}

        <button
          onClick={quickAdd}
          className="absolute inset-x-3 bottom-3 translate-y-3 rounded-full bg-ink py-2.5 text-xs font-semibold uppercase tracking-wide text-white opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100 hover:bg-brand"
        >
          {added ? "✓ Added to Bag" : "Quick Add"}
        </button>
      </div>

      <div className="flex flex-1 flex-col p-3">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-neutral-400">
          {product.brand}
        </p>
        <h3 className="mt-0.5 line-clamp-2 text-sm font-medium leading-snug">
          {product.name}
        </h3>

        <div className="mt-1 flex items-center gap-1 text-xs text-neutral-500">
          <span className="flex items-center gap-0.5 rounded bg-emerald-50 px-1.5 py-0.5 font-semibold text-emerald-700">
            {product.rating} ★
          </span>
          <span className="text-neutral-300">·</span>
          <span>{product.category}</span>
        </div>

        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-base font-bold">₹{product.price.toLocaleString("en-IN")}</span>
          {off > 0 && (
            <span className="text-xs text-neutral-400 line-through">
              ₹{product.mrp.toLocaleString("en-IN")}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

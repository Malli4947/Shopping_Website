"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { discountPct } from "@/lib/products";

export default function ProductDetail({ product, related }) {
  const { addItem } = useCart();
  const gallery = product.images?.length ? product.images : [product.image];
  const [size, setSize] = useState(null);
  const [color, setColor] = useState(product.colors[0]);
  const [qty, setQty] = useState(1);
  const [msg, setMsg] = useState("");
  const [activeImg, setActiveImg] = useState(gallery[0]);

  const off = discountPct(product.price, product.mrp);

  const handleAdd = (goToCart) => {
    if (!size) {
      setMsg("Please select a size");
      return;
    }
    addItem({ product, size, color, qty });
    setMsg("Added to your bag ✓");
    if (goToCart) window.location.href = "/cart";
  };

  return (
    <div className="container-page py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-neutral-500">
        <Link href="/" className="hover:text-brand">Home</Link>
        <span className="px-2">/</span>
        <Link href={`/${product.gender}`} className="capitalize hover:text-brand">
          {product.gender}
        </Link>
        <span className="px-2">/</span>
        <span className="text-ink">{product.category}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Gallery */}
        <div className="grid gap-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-100">
            <Image
              key={activeImg}
              src={activeImg}
              alt={product.name}
              fill
              sizes="(max-width:1024px) 100vw, 50vw"
              className="object-cover"
              priority
              unoptimized
            />
          </div>
          <div className="grid grid-cols-4 gap-3">
            {gallery.map((src, n) => (
              <button
                key={src}
                onClick={() => setActiveImg(src)}
                className={`relative aspect-square overflow-hidden rounded-lg bg-neutral-100 ring-offset-2 transition ${
                  activeImg === src ? "ring-2 ring-ink" : "hover:opacity-80"
                }`}
              >
                <Image
                  src={src}
                  alt={`${product.name} view ${n + 1}`}
                  fill
                  sizes="120px"
                  className="object-cover"
                  unoptimized
                />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-neutral-400">
            {product.brand}
          </p>
          <h1 className="mt-1 text-2xl font-bold sm:text-3xl">{product.name}</h1>

          <div className="mt-2 flex items-center gap-2 text-sm">
            <span className="flex items-center gap-1 rounded bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700">
              {product.rating} ★
            </span>
            <span className="text-neutral-400">| 1,248 ratings</span>
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-3xl font-bold">₹{product.price.toLocaleString("en-IN")}</span>
            {off > 0 && (
              <>
                <span className="text-lg text-neutral-400 line-through">
                  ₹{product.mrp.toLocaleString("en-IN")}
                </span>
                <span className="text-lg font-semibold text-brand">{off}% OFF</span>
              </>
            )}
          </div>
          <p className="mt-1 text-sm text-emerald-700">Inclusive of all taxes</p>

          {/* Colors */}
          <div className="mt-7">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide">Color</p>
            <div className="flex gap-3">
              {product.colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  aria-label={`color ${c}`}
                  className={`h-9 w-9 rounded-full border-2 transition ${
                    color === c ? "border-ink ring-2 ring-ink ring-offset-2" : "border-neutral-300"
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm font-semibold uppercase tracking-wide">Select Size</p>
              <span className="text-xs text-brand">Size Guide</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => { setSize(s); setMsg(""); }}
                  className={`min-w-12 rounded-lg border px-4 py-2.5 text-sm font-medium transition ${
                    size === s
                      ? "border-ink bg-ink text-white"
                      : "border-neutral-300 hover:border-ink"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mt-6">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide">Quantity</p>
            <div className="inline-flex items-center rounded-full border border-neutral-300">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-4 py-2 text-lg">−</button>
              <span className="w-10 text-center font-semibold">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="px-4 py-2 text-lg">+</button>
            </div>
          </div>

          {msg && (
            <p className={`mt-4 text-sm font-medium ${msg.includes("✓") ? "text-emerald-700" : "text-brand"}`}>
              {msg}
            </p>
          )}

          {/* Actions */}
          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={() => handleAdd(false)} className="btn-primary flex-1">
              Add to Bag
            </button>
            <button onClick={() => handleAdd(true)} className="btn-outline flex-1">
              Buy Now
            </button>
          </div>

          {/* Highlights */}
          <div className="mt-8 grid grid-cols-2 gap-4 rounded-2xl bg-neutral-50 p-5 text-sm">
            <Highlight t="Material" v="Premium cotton blend" />
            <Highlight t="Fit" v="True to size" />
            <Highlight t="Delivery" v="3–5 business days" />
            <Highlight t="Returns" v="30-day easy returns" />
          </div>

          <p className="mt-6 text-sm leading-relaxed text-neutral-600">
            Crafted for everyday comfort and standout style, the {product.name.toLowerCase()} from{" "}
            {product.brand} pairs effortlessly with your wardrobe staples. Breathable fabric,
            durable stitching and a flattering silhouette make it a must-have this season.
          </p>
        </div>
      </div>

      {/* Related */}
      {related?.length > 0 && (
        <section className="mt-16">
          <h2 className="section-title mb-6">You may also like</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {related.map((p) => (
              <Link
                key={p.id}
                href={`/product/${p.id}`}
                className="group overflow-hidden rounded-xl border border-neutral-200 transition hover:shadow-md"
              >
                <div className="relative aspect-[4/5] bg-neutral-100">
                  <Image src={p.image} alt={p.name} fill sizes="25vw" className="object-cover transition group-hover:scale-105" />
                </div>
                <div className="p-3">
                  <p className="line-clamp-1 text-sm font-medium">{p.name}</p>
                  <p className="mt-1 text-sm font-bold">₹{p.price.toLocaleString("en-IN")}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function Highlight({ t, v }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-wide text-neutral-400">{t}</p>
      <p className="font-medium">{v}</p>
    </div>
  );
}

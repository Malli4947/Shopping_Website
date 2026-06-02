"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, removeItem, setQty, clear, subtotal, savings, count } = useCart();
  const [placed, setPlaced] = useState(false);

  const shipping = subtotal > 999 || subtotal === 0 ? 0 : 99;
  const total = subtotal + shipping;

  if (placed) {
    return (
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center text-center">
        <div className="grid h-20 w-20 place-items-center rounded-full bg-emerald-100 text-4xl">✓</div>
        <h1 className="mt-6 text-3xl font-bold">Order placed!</h1>
        <p className="mt-2 max-w-md text-neutral-600">
          Thank you for shopping with Fashionly. A confirmation has been sent to your email.
          Your order will arrive in 3–5 business days.
        </p>
        <Link href="/" className="btn-primary mt-8">Continue Shopping</Link>
      </div>
    );
  }

  if (count === 0) {
    return (
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center text-center">
        <div className="text-6xl">🛍️</div>
        <h1 className="mt-4 text-2xl font-bold">Your bag is empty</h1>
        <p className="mt-2 text-neutral-500">Looks like you haven't added anything yet.</p>
        <div className="mt-8 flex gap-3">
          <Link href="/women" className="btn-primary">Shop Women</Link>
          <Link href="/men" className="btn-outline">Shop Men</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-page py-10">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold">My Bag ({count})</h1>
        <button onClick={clear} className="text-sm text-neutral-500 underline hover:text-brand">
          Clear bag
        </button>
      </div>

      <div className="grid gap-10 lg:grid-cols-3">
        {/* Items */}
        <div className="space-y-4 lg:col-span-2">
          {items.map((i) => (
            <div key={i.key} className="flex gap-4 rounded-xl border border-neutral-200 p-3 sm:p-4">
              <div className="relative h-32 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                <Image src={i.image} alt={i.name} fill sizes="96px" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold uppercase text-neutral-400">{i.brand}</p>
                    <Link href={`/product/${i.id}`} className="font-medium hover:text-brand">
                      {i.name}
                    </Link>
                    <p className="mt-1 flex items-center gap-3 text-sm text-neutral-500">
                      <span>Size: {i.size}</span>
                      <span className="flex items-center gap-1">
                        Color:
                        <span className="inline-block h-3 w-3 rounded-full border" style={{ backgroundColor: i.color }} />
                      </span>
                    </p>
                  </div>
                  <button onClick={() => removeItem(i.key)} className="text-neutral-400 hover:text-brand" aria-label="Remove">
                    ✕
                  </button>
                </div>

                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="inline-flex items-center rounded-full border border-neutral-300">
                    <button onClick={() => setQty(i.key, i.qty - 1)} className="px-3 py-1 text-lg">−</button>
                    <span className="w-8 text-center text-sm font-semibold">{i.qty}</span>
                    <button onClick={() => setQty(i.key, i.qty + 1)} className="px-3 py-1 text-lg">+</button>
                  </div>
                  <div className="text-right">
                    <span className="font-bold">₹{(i.price * i.qty).toLocaleString("en-IN")}</span>
                    {i.mrp > i.price && (
                      <span className="ml-2 text-xs text-neutral-400 line-through">
                        ₹{(i.mrp * i.qty).toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <aside className="h-fit rounded-xl border border-neutral-200 p-6 lg:sticky lg:top-28">
          <h2 className="text-lg font-bold">Order Summary</h2>
          <div className="mt-4 space-y-3 text-sm">
            <Row label={`Subtotal (${count} items)`} value={`₹${subtotal.toLocaleString("en-IN")}`} />
            {savings > 0 && (
              <Row label="Discount savings" value={`− ₹${savings.toLocaleString("en-IN")}`} accent />
            )}
            <Row label="Shipping" value={shipping === 0 ? "FREE" : `₹${shipping}`} />
            <div className="border-t border-neutral-200 pt-3">
              <Row label="Total" value={`₹${total.toLocaleString("en-IN")}`} bold />
            </div>
          </div>

          {savings > 0 && (
            <p className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700">
              You're saving ₹{savings.toLocaleString("en-IN")} on this order! 🎉
            </p>
          )}

          <button onClick={() => setPlaced(true)} className="btn-primary mt-6 w-full">
            Place Order
          </button>
          <Link href="/" className="mt-3 block text-center text-sm text-neutral-500 hover:text-brand">
            Continue shopping
          </Link>

          <p className="mt-4 text-center text-xs text-neutral-400">
            🔒 Safe & secure checkout · Demo store
          </p>
        </aside>
      </div>
    </div>
  );
}

function Row({ label, value, bold, accent }) {
  return (
    <div className="flex items-center justify-between">
      <span className={bold ? "font-bold" : "text-neutral-600"}>{label}</span>
      <span className={`${bold ? "text-lg font-bold" : ""} ${accent ? "text-emerald-700" : ""}`}>
        {value}
      </span>
    </div>
  );
}

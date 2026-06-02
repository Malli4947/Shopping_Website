"use client";

import { useMemo, useState } from "react";
import ProductGrid from "./ProductGrid";

const SORTS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "discount", label: "Discount" },
  { value: "rating", label: "Customer Rating" },
];

export default function CategoryClient({ meta, categories }) {
  const [active, setActive] = useState("All");
  const [sort, setSort] = useState("featured");

  const products = useMemo(() => {
    let list = meta.products;
    if (active !== "All") list = list.filter((p) => p.category === active);
    const sorted = [...list];
    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "discount":
        sorted.sort(
          (a, b) => (b.mrp - b.price) / b.mrp - (a.mrp - a.price) / a.mrp
        );
        break;
      case "rating":
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }
    return sorted;
  }, [meta.products, active, sort]);

  return (
    <div className="container-page py-10">
      {/* Filters */}
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActive("All")}
            className={`chip ${active === "All" ? "chip-active" : ""}`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`chip ${active === c ? "chip-active" : ""}`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm text-neutral-500">{products.length} items</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-full border border-neutral-300 px-4 py-2 text-sm outline-none focus:border-ink"
          >
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                Sort: {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {products.length ? (
        <ProductGrid products={products} />
      ) : (
        <p className="py-20 text-center text-neutral-500">No products found.</p>
      )}
    </div>
  );
}

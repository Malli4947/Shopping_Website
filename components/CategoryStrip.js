import Link from "next/link";

const CATS = [
  { href: "/women", label: "Women", kw: "woman,fashion", lock: 31, sub: "Dresses · Tops · Ethnic" },
  { href: "/men", label: "Men", kw: "man,fashion", lock: 12, sub: "Shirts · Jeans · Jackets" },
  { href: "/kids", label: "Kids", kw: "kids,fashion", lock: 7, sub: "Boys · Girls · Infants" },
];

export default function CategoryStrip() {
  return (
    <section className="container-page py-16">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <h2 className="section-title">Shop by category</h2>
          <p className="mt-1 text-neutral-500">Pick a department and start exploring</p>
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {CATS.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl"
          >
            <div
              className="absolute inset-0 transition duration-500 group-hover:scale-105"
              style={{
                backgroundImage: `url(https://loremflickr.com/800/600/${c.kw}?lock=${c.lock})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <h3 className="text-2xl font-bold">{c.label}</h3>
              <p className="text-sm text-neutral-200">{c.sub}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold uppercase tracking-wide">
                Shop now <span className="transition group-hover:translate-x-1">→</span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

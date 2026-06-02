import Link from "next/link";
import Hero from "@/components/Hero";
import CategoryStrip from "@/components/CategoryStrip";
import ProductGrid from "@/components/ProductGrid";
import { men, women, kids } from "@/lib/products";

const PERKS = [
  { t: "Free Shipping", d: "On orders over ₹999", icon: "🚚" },
  { t: "Easy Returns", d: "30-day return policy", icon: "↩️" },
  { t: "Secure Payments", d: "100% protected checkout", icon: "🔒" },
  { t: "24/7 Support", d: "We're here to help", icon: "💬" },
];

function Section({ title, subtitle, href, products }) {
  return (
    <section className="container-page py-12">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <h2 className="section-title">{title}</h2>
          <p className="mt-1 text-neutral-500">{subtitle}</p>
        </div>
        <Link href={href} className="hidden text-sm font-semibold uppercase tracking-wide hover:text-brand sm:block">
          View all →
        </Link>
      </div>
      <ProductGrid products={products} />
      <div className="mt-8 text-center sm:hidden">
        <Link href={href} className="btn-outline">View all</Link>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Perks bar */}
      <div className="border-b border-neutral-200 bg-neutral-50">
        <div className="container-page grid grid-cols-2 gap-4 py-6 md:grid-cols-4">
          {PERKS.map((p) => (
            <div key={p.t} className="flex items-center gap-3">
              <span className="text-2xl">{p.icon}</span>
              <div>
                <p className="text-sm font-bold">{p.t}</p>
                <p className="text-xs text-neutral-500">{p.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <CategoryStrip />

      {/* Promo banner */}
      <section className="container-page">
        <div className="grid gap-5 md:grid-cols-2">
          <PromoCard
            kw="sale,fashion,clothing"
            lock={61}
            eyebrow="End of Season"
            title="Up to 60% Off"
            cta="Shop Sale"
            href="/women"
          />
          <PromoCard
            kw="saree,indian,fashion"
            lock={29}
            eyebrow="Festive Edit"
            title="Ethnic Wear"
            cta="Explore"
            href="/women"
          />
        </div>
      </section>

      <Section
        title="Women's New Arrivals"
        subtitle="Fresh styles just dropped"
        href="/women"
        products={women.slice(0, 8)}
      />
      <Section
        title="Men's Bestsellers"
        subtitle="The pieces everyone's wearing"
        href="/men"
        products={men.slice(0, 8)}
      />
      <Section
        title="Kids' Favourites"
        subtitle="Comfy, playful & adorable"
        href="/kids"
        products={kids.slice(0, 8)}
      />
    </>
  );
}

function PromoCard({ kw, lock, eyebrow, title, cta, href }) {
  return (
    <Link
      href={href}
      className="group relative flex aspect-[16/7] items-center overflow-hidden rounded-2xl"
    >
      <div
        className="absolute inset-0 transition duration-500 group-hover:scale-105"
        style={{
          backgroundImage: `url(https://loremflickr.com/900/400/${kw}?lock=${lock})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />
      <div className="relative p-8 text-white">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">{eyebrow}</p>
        <h3 className="mt-2 text-3xl font-extrabold">{title}</h3>
        <span className="mt-4 inline-block rounded-full bg-white px-5 py-2 text-sm font-semibold text-ink transition group-hover:bg-brand group-hover:text-white">
          {cta}
        </span>
      </div>
    </Link>
  );
}

import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-neutral-900 text-white">
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: "url(https://loremflickr.com/1800/900/fashion,model,clothing?lock=20)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
      <div className="container-page relative flex min-h-[520px] flex-col justify-center py-20">
        <p className="animate-fadeUp text-sm font-semibold uppercase tracking-[0.3em] text-brand">
          New Season · 2026
        </p>
        <h1 className="mt-4 max-w-2xl animate-fadeUp text-5xl font-extrabold leading-tight sm:text-6xl">
          Style that moves
          <br /> with you.
        </h1>
        <p className="mt-5 max-w-lg animate-fadeUp text-lg text-neutral-200">
          Discover the latest in Men, Women & Kids fashion. Fresh drops every week,
          curated for every mood and moment.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/women" className="btn-primary bg-white text-ink hover:bg-brand hover:text-white">
            Shop Women
          </Link>
          <Link href="/men" className="btn-outline border-white text-white hover:bg-white hover:text-ink">
            Shop Men
          </Link>
          <Link href="/kids" className="btn-outline border-white text-white hover:bg-white hover:text-ink">
            Shop Kids
          </Link>
        </div>
      </div>
    </section>
  );
}

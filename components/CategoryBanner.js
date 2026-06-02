export default function CategoryBanner({ label, tagline, kw, lock }) {
  return (
    <section className="relative overflow-hidden bg-neutral-900 text-white">
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: `url(https://loremflickr.com/1800/600/${kw}?lock=${lock})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/20" />
      <div className="container-page relative py-16 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">Collection</p>
        <h1 className="mt-2 text-4xl font-extrabold sm:text-5xl">{label}</h1>
        <p className="mt-2 max-w-md text-neutral-200">{tagline}</p>
      </div>
    </section>
  );
}

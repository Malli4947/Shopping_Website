import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-neutral-200 bg-neutral-50">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand + contact */}
        <div>
          <span className="text-2xl font-extrabold tracking-tight">
            Fashion<span className="text-brand">ly</span>
          </span>
          <p className="mt-3 max-w-xs text-sm text-neutral-600">
            Trend-led fashion for Men, Women & Kids. Quality fabrics, fair prices,
            delivered to your door.
          </p>
          <div className="mt-5 space-y-2 text-sm text-neutral-700">
            <p className="font-semibold text-ink">Arjun</p>
            <p>
              <a href="mailto:arjun.lattupalli@gmail.com" className="hover:text-brand">
                arjun.lattupalli@gmail.com
              </a>
            </p>
            <p>
              <a href="tel:+916304434947" className="hover:text-brand">
                +91 63044 34947
              </a>
            </p>
            <p>Hyderabad, Telangana, India</p>
          </div>
        </div>

        {/* Shop */}
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wide">Shop</h4>
          <ul className="space-y-2 text-sm text-neutral-600">
            <li><Link href="/men" className="hover:text-brand">Men</Link></li>
            <li><Link href="/women" className="hover:text-brand">Women</Link></li>
            <li><Link href="/kids" className="hover:text-brand">Kids</Link></li>
            <li><Link href="/cart" className="hover:text-brand">My Bag</Link></li>
          </ul>
        </div>

        {/* Help */}
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wide">Help</h4>
          <ul className="space-y-2 text-sm text-neutral-600">
            <li><span className="hover:text-brand">Track Order</span></li>
            <li><span className="hover:text-brand">Returns & Exchange</span></li>
            <li><span className="hover:text-brand">Shipping Info</span></li>
            <li><span className="hover:text-brand">FAQs</span></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wide">Stay in the loop</h4>
          <p className="mb-3 text-sm text-neutral-600">
            Subscribe for new arrivals & exclusive offers.
          </p>
          <div className="flex overflow-hidden rounded-full border border-neutral-300 bg-white">
            <input
              type="email"
              placeholder="Email address"
              className="w-full bg-transparent px-4 py-2.5 text-sm outline-none"
            />
            <button className="bg-ink px-5 text-sm font-semibold text-white hover:bg-brand">
              Join
            </button>
          </div>
          <div className="mt-5 flex gap-3">
            {["Instagram", "Facebook", "X", "YouTube"].map((s) => (
              <span
                key={s}
                className="grid h-9 w-9 place-items-center rounded-full border border-neutral-300 text-[10px] font-semibold uppercase text-neutral-600"
              >
                {s[0]}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-200">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-neutral-500 sm:flex-row">
          <p>© {2026} Fashionly. All rights reserved.</p>
          <p className="flex gap-4">
            <span>Privacy Policy</span>
            <span>Terms of Use</span>
            <span>Made in India 🇮🇳</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

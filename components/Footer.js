import Link from "next/link";

const SOCIALS = [
  { name: "Instagram", href: "#", icon: InstagramIcon, color: "hover:bg-gradient-to-tr hover:from-amber-500 hover:via-pink-600 hover:to-purple-600" },
  { name: "Facebook", href: "#", icon: FacebookIcon, color: "hover:bg-[#1877f2]" },
  { name: "X", href: "#", icon: XIcon, color: "hover:bg-black" },
  { name: "YouTube", href: "#", icon: YouTubeIcon, color: "hover:bg-[#ff0000]" },
];

const PAY = ["VISA", "Mastercard", "UPI", "Paytm", "RuPay"];

export default function Footer() {
  return (
    <footer className="mt-20 bg-neutral-950 text-neutral-300">
      {/* top */}
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-5">
        {/* Brand + contact */}
        <div className="lg:col-span-2">
          <span className="text-2xl font-extrabold tracking-tight text-white">
            Fashion<span className="text-brand">ly</span>
          </span>
          <p className="mt-3 max-w-xs text-sm text-neutral-400">
            Trend-led fashion for Men, Women & Kids. Quality fabrics, fair prices,
            delivered to your door.
          </p>

          <div className="mt-6 space-y-2.5 text-sm">
            <p className="text-base font-semibold text-white">Arjun</p>
            <p className="flex items-center gap-2.5">
              <MailIcon />
              <a href="mailto:arjun.lattupalli@gmail.com" className="transition hover:text-brand">
                arjun.lattupalli@gmail.com
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <PhoneIcon />
              <a href="tel:+916304434947" className="transition hover:text-brand">
                +91 63044 34947
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <PinIcon />
              <span>Hyderabad, Telangana, India</span>
            </p>
          </div>

          {/* Social icons */}
          <div className="mt-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Follow us
            </p>
            <div className="flex gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  className={`grid h-11 w-11 place-items-center rounded-full bg-neutral-800 text-white transition-all duration-300 hover:-translate-y-1 hover:text-white ${s.color}`}
                >
                  <s.icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Shop */}
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">Shop</h4>
          <ul className="space-y-2.5 text-sm text-neutral-400">
            <li><Link href="/men" className="transition hover:text-brand">Men</Link></li>
            <li><Link href="/women" className="transition hover:text-brand">Women</Link></li>
            <li><Link href="/kids" className="transition hover:text-brand">Kids</Link></li>
            <li><Link href="/cart" className="transition hover:text-brand">My Bag</Link></li>
          </ul>
        </div>

        {/* Help */}
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">Help</h4>
          <ul className="space-y-2.5 text-sm text-neutral-400">
            <li><span className="cursor-pointer transition hover:text-brand">Track Order</span></li>
            <li><span className="cursor-pointer transition hover:text-brand">Returns & Exchange</span></li>
            <li><span className="cursor-pointer transition hover:text-brand">Shipping Info</span></li>
            <li><span className="cursor-pointer transition hover:text-brand">FAQs</span></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">Newsletter</h4>
          <p className="mb-3 text-sm text-neutral-400">
            Subscribe for new arrivals & exclusive offers.
          </p>
          <div className="flex overflow-hidden rounded-full border border-neutral-700 bg-neutral-900 focus-within:border-brand">
            <input
              type="email"
              placeholder="Email address"
              className="w-full bg-transparent px-4 py-2.5 text-sm text-white outline-none placeholder:text-neutral-500"
            />
            <button className="bg-brand px-5 text-sm font-semibold text-white transition hover:bg-brand-dark">
              Join
            </button>
          </div>
        </div>
      </div>

      {/* payment strip */}
      <div className="border-t border-neutral-800">
        <div className="container-page flex flex-wrap items-center justify-between gap-4 py-5">
          <p className="text-xs uppercase tracking-wider text-neutral-500">We accept</p>
          <div className="flex flex-wrap gap-2">
            {PAY.map((p) => (
              <span
                key={p}
                className="rounded-md bg-neutral-800 px-3 py-1.5 text-[11px] font-semibold text-neutral-200"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* bottom bar */}
      <div className="border-t border-neutral-800">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-neutral-500 sm:flex-row">
          <p>© 2026 Fashionly. All rights reserved.</p>
          <p className="flex gap-4">
            <span className="cursor-pointer hover:text-brand">Privacy Policy</span>
            <span className="cursor-pointer hover:text-brand">Terms of Use</span>
            <span>Made in India 🇮🇳</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ---------- icons ---------- */
function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function FacebookIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
    </svg>
  );
}
function XIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.66l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}
function YouTubeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23 12s0-3.2-.4-4.7a2.5 2.5 0 0 0-1.8-1.8C19.2 5 12 5 12 5s-7.2 0-8.8.5A2.5 2.5 0 0 0 1.4 7.3C1 8.8 1 12 1 12s0 3.2.4 4.7a2.5 2.5 0 0 0 1.8 1.8C4.8 19 12 19 12 19s7.2 0 8.8-.5a2.5 2.5 0 0 0 1.8-1.8C23 15.2 23 12 23 12Zm-13 3V9l5.2 3L10 15Z" />
    </svg>
  );
}
function MailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-brand">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m2 6 10 7 10-7" />
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-brand">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6 6l1.1-1.1a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.7 2Z" />
    </svg>
  );
}
function PinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-brand">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

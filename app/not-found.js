import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="text-6xl font-extrabold text-brand">404</p>
      <h1 className="mt-4 text-2xl font-bold">Page not found</h1>
      <p className="mt-2 text-neutral-500">
        The page you're looking for doesn't exist or has moved.
      </p>
      <Link href="/" className="btn-primary mt-8">Back to Home</Link>
    </div>
  );
}

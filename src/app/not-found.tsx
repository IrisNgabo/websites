import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-brand-950 px-6 text-center text-white">
      <div>
        <p className="font-display text-7xl font-extrabold text-accent-400">404</p>
        <h1 className="mt-4 text-3xl font-bold">Page not found</h1>
        <p className="mt-2 text-brand-200">The page you are looking for does not exist or has moved.</p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-white px-6 py-3 font-semibold text-brand-900 hover:bg-brand-50"
        >
          Back to the homepage
        </Link>
      </div>
    </main>
  );
}

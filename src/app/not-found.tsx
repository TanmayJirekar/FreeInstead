import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-5 text-center">
      <div>
        <p className="text-sm font-bold text-[var(--primary)]">404</p>
        <h1 className="mt-2 text-4xl font-bold">This page went missing</h1>
        <p className="mt-3 text-[#64728e]">Try searching for a tool instead.</p>
        <Link href="/" className="mt-6 inline-block rounded-lg bg-[var(--primary)] px-5 py-3 font-bold text-white">
          Back to freeInstead
        </Link>
      </div>
    </main>
  );
}

import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-5 py-16">
      <Link href="/" className="font-bold text-[var(--primary)]">← freeInstead</Link>
      <h1 className="mt-8 text-4xl font-bold">About freeInstead</h1>
      <p className="mt-5 leading-7 text-[#64728e]">
        freeInstead helps people find understandable alternatives to paid software. We keep the main choice simple: the paid tool, the free alternative and a clear place to start.
      </p>
    </main>
  );
}

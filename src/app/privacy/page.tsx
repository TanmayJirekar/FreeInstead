import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-5 py-16">
      <Link href="/" className="font-bold text-[var(--primary)]">← freeInstead</Link>
      <h1 className="mt-8 text-4xl font-bold">Privacy</h1>
      <p className="mt-5 leading-7 text-[#64728e]">
        freeInstead browsing does not require an account. Account and privacy details will be added with authentication in the next phase.
      </p>
    </main>
  );
}

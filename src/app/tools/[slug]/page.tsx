import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { allRows, officialUrls, slugify } from "@/data/swaps";

type ToolProps = { params: Promise<{ slug: string }> };

function findRow(slug: string) {
  return allRows.find((row) => `${slugify(row.freeName)}-${row.number}` === slug);
}

export async function generateMetadata({ params }: ToolProps): Promise<Metadata> {
  const row = findRow((await params).slug);
  return {
    title: row ? `${row.freeName} alternative to ${row.paidName}` : "Tool guide",
  };
}

export function generateStaticParams() {
  return allRows.map((row) => ({ slug: `${slugify(row.freeName)}-${row.number}` }));
}

export default async function ToolPage({ params }: ToolProps) {
  const row = findRow((await params).slug);

  if (!row) {
    return (
      <main className="grid min-h-screen place-items-center px-5 text-center">
        <div>
          <h1 className="text-4xl font-bold">Tool not found</h1>
          <Link href="/explore" className="mt-6 inline-block rounded-lg bg-[var(--primary)] px-5 py-3 font-bold text-white">
            Explore tools
          </Link>
        </div>
      </main>
    );
  }

  const url = officialUrls[row.freeName];

  return (
    <main className="min-h-screen">
      <header className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto max-w-5xl px-5 py-4">
          <Link href="/" className="font-bold">freeInstead</Link>
        </div>
      </header>
      <section className="mx-auto max-w-5xl px-5 py-10">
        <Link href="/explore" className="text-sm font-bold text-[var(--primary)]">← Back to explore</Link>
        <div className="mt-6 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
          <span className="rounded-full bg-[#eaeaff] px-3 py-1 text-xs font-bold text-[var(--primary)]">{row.category}</span>
          <p className="mt-6 text-sm font-semibold text-[var(--paid)] line-through">{row.paidName}</p>
          <h1 className="mt-1 text-4xl font-bold text-[var(--free)]">{row.freeName}</h1>
          <p className="mt-4 max-w-2xl text-[#64728e]">
            {row.freeName} is listed as a free or open-source-style alternative to {row.paidName}. Review the official plan and platform details before you switch.
          </p>
          {url ? (
            <a href={url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[var(--primary)] px-5 py-3 font-bold text-white">
              Visit official site <ExternalLink className="size-4" />
            </a>
          ) : (
            <p className="mt-6 rounded-lg bg-[#fff7ed] p-3 text-sm font-bold text-[#9a5b13]">Official link needs review before publishing.</p>
          )}
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <h2 className="text-2xl font-bold">Getting started</h2>
            <ol className="mt-5 space-y-4">
              {[
                `Open the ${row.freeName} official page.`,
                "Review the current price, free limits and compatibility.",
                "Create an account or download the software if the plan suits you.",
                "Try an important task before leaving your paid tool.",
              ].map((step, index) => (
                <li key={step} className="flex gap-3">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#eaeaff] text-xs font-bold text-[var(--primary)]">{index + 1}</span>
                  <span className="text-sm leading-6 text-[#64728e]">{step}</span>
                </li>
              ))}
            </ol>
          </section>
          <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <h2 className="text-2xl font-bold">Before you switch</h2>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-[#64728e]">
              <li>Check whether files or projects can be exported.</li>
              <li>Compare features that matter to your daily work.</li>
              <li>Use a test project to confirm your workflow.</li>
              <li>Plans and limits can change. Confirm them on the official site.</li>
            </ul>
          </section>
        </div>
      </section>
    </main>
  );
}

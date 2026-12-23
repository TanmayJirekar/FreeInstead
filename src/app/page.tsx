import Link from "next/link";
import { ArrowRight, Bookmark, ExternalLink, Monitor, Search, Smartphone } from "lucide-react";
import { AdSlot } from "@/components/ad-slot";
import { categories, popularSwaps, allRows, slugify } from "@/data/swaps";

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold">
            <span className="grid size-8 place-items-center rounded-lg bg-[var(--primary)] text-sm text-white">fI</span>
            <span>freeInstead</span>
          </Link>
          <nav className="flex items-center gap-3 text-sm font-semibold sm:gap-6">
            <Link href="/explore" className="hidden hover:text-[var(--primary)] sm:block">Explore</Link>
            <AdSlot placement="navbar" />
            <div className="hidden items-center gap-6 sm:flex">
              <Link href="/about" className="hover:text-[var(--primary)]">About</Link>
              <Link href="/contact" className="hover:text-[var(--primary)]">Contact</Link>
            </div>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-5 pb-16 pt-14 text-center sm:pt-20">
          <div className="mx-auto max-w-3xl">
            <span className="rounded-full bg-[#eaeaff] px-3 py-1 text-sm font-bold text-[var(--primary)]">300+ useful swaps</span>
            <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-6xl">
              Find a <span className="text-[var(--free)]">free alternative</span><br />to the tool you use
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base text-[#64728e] sm:text-lg">
              Simple guides, honest pricing and official links. No jargon.
            </p>
            <form action="/explore" className="mx-auto mt-8 flex max-w-2xl gap-2">
              <label className="relative flex-1">
                <span className="sr-only">Search paid tools</span>
                <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[#8390a8]" />
                <input
                  name="q"
                  type="search"
                  placeholder="Which paid tool do you use?"
                  className="h-14 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] pl-12 pr-4 text-left outline-none shadow-sm focus:border-[var(--primary)] focus:ring-4 focus:ring-[#3a36db]/10"
                />
              </label>
              <button type="submit" aria-label="Search" className="grid size-14 shrink-0 place-items-center rounded-xl bg-[var(--primary)] text-white shadow-lg shadow-[#3a36db]/20 hover:bg-[#302db7]">
                <ArrowRight className="size-5" />
              </button>
            </form>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <Link
                  key={category}
                  href={`/explore${category === "All" ? "" : `?category=${encodeURIComponent(category)}`}`}
                  className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold hover:border-[var(--primary)] hover:text-[var(--primary)]"
                >
                  {category}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-[var(--border)] bg-[var(--surface)] py-14">
          <div className="mx-auto max-w-6xl px-5">
            <div className="mb-7 flex items-end justify-between">
              <div>
                <p className="text-sm font-bold text-[var(--primary)]">Popular now</p>
                <h2 className="mt-1 text-3xl font-bold">Easy first swaps</h2>
              </div>
              <Link href="/explore" className="hidden items-center gap-1 text-sm font-bold text-[var(--primary)] sm:flex">
                View all <ArrowRight className="size-4" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {popularSwaps.map((swap) => (
                (() => {
                  const matchingRow = allRows.find((row) => row.freeName === swap.freeName);
                  const toolSlug = matchingRow
                    ? `${slugify(matchingRow.freeName)}-${matchingRow.number}`
                    : swap.slug;
                  return (
                <article key={swap.slug} className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-5">
                  <div className="flex items-start justify-between">
                    <span className="rounded-full bg-[var(--surface)] px-2.5 py-1 text-xs font-bold text-[#65718a]">{swap.category}</span>
                    <button type="button" aria-label={`Save ${swap.freeName}`} className="grid size-9 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--primary)] hover:text-[var(--primary)]">
                      <Bookmark className="size-4" />
                    </button>
                  </div>
                  <p className="mt-5 text-sm font-semibold text-[var(--paid)] line-through">{swap.paidName}</p>
                  <h3 className="mt-1 text-2xl font-bold text-[var(--free)]">{swap.freeName}</h3>
                  <p className="mt-3 min-h-12 text-sm leading-6 text-[#64728e]">{swap.description}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-4">
                    <span className="flex items-center gap-1.5 text-xs font-bold text-[#64728e]">
                      {swap.platforms.length > 2 ? <Monitor className="size-4" /> : <Smartphone className="size-4" />}
                      {swap.platforms.join(" · ")}
                    </span>
                    <span className="rounded-md bg-[#e7f6ef] px-2 py-1 text-xs font-bold text-[var(--free)]">
                      {swap.pricing === "freemium" ? "Free + paid" : "Free"}
                    </span>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <Link href={`/tools/${toolSlug}`} className="rounded-lg bg-[var(--primary)] px-3 py-2.5 text-center text-sm font-bold text-white hover:bg-[#302db7]">
                      View guide
                    </Link>
                    <a href={swap.officialUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-2.5 text-sm font-bold hover:border-[var(--primary)]">
                      Official <ExternalLink className="size-3.5" />
                    </a>
                  </div>
                </article>
                  );
                })()
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16">
          <div className="mb-8 text-center">
            <p className="text-sm font-bold text-[var(--primary)]">How it works</p>
            <h2 className="mt-1 text-3xl font-bold">From paid to free in 3 steps</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ["1", "Search", "Enter the paid tool you want to replace."],
              ["2", "Compare", "Check the free option and what it can do."],
              ["3", "Start", "Open the official site and follow the guide."],
            ].map(([number, title, text]) => (
              <div key={number} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <span className="grid size-10 place-items-center rounded-full bg-[#eaeaff] text-sm font-bold text-[var(--primary)]">{number}</span>
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#64728e]">{text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto max-w-6xl px-5 py-8 text-sm text-[#64728e]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-bold text-[var(--foreground)]">freeInstead</p>
            <div className="flex gap-5">
              <Link href="/about" className="hover:text-[var(--primary)]">About</Link>
              <Link href="/contact" className="hover:text-[var(--primary)]">Contact / Advertise</Link>
              <Link href="/privacy" className="hover:text-[var(--primary)]">Privacy</Link>
            </div>
          </div>
          <p className="mt-5 text-xs">Plans and limits change, so check the official site. Product names belong to their owners.</p>
        </div>
      </footer>
    </div>
  );
}

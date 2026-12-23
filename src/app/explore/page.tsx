import Link from "next/link";
import { ExternalLink, Search } from "lucide-react";
import { AdSlot } from "@/components/ad-slot";
import { allRows, officialUrls, slugify } from "@/data/swaps";

type ExploreProps = {
  searchParams: Promise<{ q?: string; category?: string }>;
};

export const instant = false;

export default async function ExplorePage({ searchParams }: ExploreProps) {
  const params = await searchParams;
  const query = (params.q ?? "").trim().toLowerCase();
  const category = params.category ?? "All";
  const categoryNames = ["All", ...Array.from(new Set(allRows.map((row) => row.category))).sort()];

  const results = allRows.filter((row) => {
    const matchesCategory = category === "All" || row.category === category;
    const matchesSearch =
      !query ||
      row.paidName.toLowerCase().includes(query) ||
      row.freeName.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen">
      <header className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold">
            <span className="grid size-8 place-items-center rounded-lg bg-[var(--primary)] text-sm text-white">fI</span>
            freeInstead
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/contact" className="hidden text-sm font-bold text-[var(--primary)] sm:block">Contact</Link>
            <Link href="/" className="text-sm font-bold text-[var(--primary)]">Home</Link>
            <AdSlot placement="navbar" />
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-10">
        <h1 className="text-4xl font-bold">Explore alternatives</h1>
        <p className="mt-2 text-[#64728e]">{results.length} matching swaps</p>

        <form action="/explore" className="mt-6 flex gap-2">
          {category !== "All" && <input type="hidden" name="category" value={category} />}
          <label className="relative flex-1">
            <span className="sr-only">Search paid or free tools</span>
            <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[#8390a8]" />
            <input
              name="q"
              defaultValue={params.q ?? ""}
              type="search"
              placeholder="Search a paid or free tool"
              className="h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] pl-12 pr-4 outline-none focus:border-[var(--primary)]"
            />
          </label>
          <button className="rounded-xl bg-[var(--primary)] px-5 font-bold text-white">Search</button>
        </form>

        <div className="mt-5 flex flex-wrap gap-2">
          {categoryNames.map((name) => (
            <Link
              key={name}
              href={`/explore?category=${encodeURIComponent(name)}${query ? `&q=${encodeURIComponent(query)}` : ""}`}
              className={`rounded-full border px-4 py-2 text-sm font-semibold ${
                name === category
                  ? "border-[var(--primary)] bg-[var(--primary)] text-white"
                  : "border-[var(--border)] bg-[var(--surface)]"
              }`}
            >
              {name}
            </Link>
          ))}
        </div>

        {results.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-10 text-center">
            <h2 className="text-2xl font-bold">No matches found</h2>
            <p className="mt-2 text-[#64728e]">Try a different name or category.</p>
          </div>
        ) : (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((row) => {
              const url = officialUrls[row.freeName];
              return (
                <article key={row.number} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                  <div className="flex justify-between">
                    <span className="text-xs font-bold text-[#65718a]">{row.category}</span>
                    <span className="text-xs font-bold text-[#65718a]">#{row.number}</span>
                  </div>
                  <p className="mt-4 text-sm font-semibold text-[var(--paid)] line-through">{row.paidName}</p>
                  <h2 className="mt-1 text-2xl font-bold text-[var(--free)]">{row.freeName}</h2>
                  <p className="mt-3 min-h-12 text-sm leading-6 text-[#64728e]">
                    A potential free alternative to {row.paidName}. Check current plans and features before switching.
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <Link href={`/tools/${slugify(row.freeName)}-${row.number}`} className="rounded-lg bg-[var(--primary)] px-3 py-2.5 text-center text-sm font-bold text-white">
                      View guide
                    </Link>
                    {url ? (
                      <a href={url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1 rounded-lg border border-[var(--border)] px-3 py-2.5 text-sm font-bold">
                        Official <ExternalLink className="size-3.5" />
                      </a>
                    ) : (
                      <span className="grid place-items-center rounded-lg border border-[var(--border)] px-3 py-2.5 text-xs font-bold text-[#64728e]">
                        Link review
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}

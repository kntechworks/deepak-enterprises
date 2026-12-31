"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const navButton =
  "inline-flex h-9 items-center gap-1 border border-line bg-card px-3 text-sm text-ink transition hover:border-gold disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-line";

export function usePagination<T>(items: T[], pageSize: number, resetKey: unknown = "") {
  const [page, setPage] = useState(1);
  const pageCount = Math.max(1, Math.ceil(items.length / pageSize));

  useEffect(() => {
    setPage(1);
  }, [resetKey]);

  const current = Math.min(page, pageCount);
  const start = (current - 1) * pageSize;
  return {
    page: current,
    pageCount,
    total: items.length,
    start,
    end: Math.min(start + pageSize, items.length),
    rows: items.slice(start, start + pageSize),
    setPage,
  };
}

function pageList(page: number, count: number): (number | "gap")[] {
  if (count <= 7) return Array.from({ length: count }, (_, index) => index + 1);
  const pages = new Set([1, count, page - 1, page, page + 1]);
  const sorted = [...pages].filter((value) => value >= 1 && value <= count).sort((a, b) => a - b);
  const out: (number | "gap")[] = [];
  sorted.forEach((value, index) => {
    if (index && value - sorted[index - 1] > 1) out.push("gap");
    out.push(value);
  });
  return out;
}

type PaginationProps = {
  page: number;
  pageCount: number;
  total: number;
  start: number;
  end: number;
  onPage: (page: number) => void;
  label?: string;
};

export function Pagination({ page, pageCount, total, start, end, onPage, label = "items" }: PaginationProps) {
  if (total === 0) return null;
  const go = (next: number) => {
    onPage(next);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav aria-label="Pagination" className="mt-6 flex flex-wrap items-center justify-between gap-4">
      <p className="text-sm text-muted">
        Showing {start + 1}–{end} of {total} {label}
      </p>
      {pageCount > 1 ? (
        <div className="flex items-center gap-1">
          <button type="button" className={navButton} onClick={() => go(page - 1)} disabled={page <= 1} aria-label="Previous page">
            <ChevronLeft size={14} />
            Prev
          </button>
          {pageList(page, pageCount).map((entry, index) =>
            entry === "gap" ? (
              <span key={`gap-${index}`} className="px-1 text-muted">
                …
              </span>
            ) : (
              <button
                key={entry}
                type="button"
                onClick={() => go(entry)}
                aria-current={entry === page ? "page" : undefined}
                className={
                  entry === page
                    ? "h-9 min-w-9 border border-ink bg-ink px-2 text-sm text-paper"
                    : "h-9 min-w-9 border border-line bg-card px-2 text-sm text-ink hover:border-gold"
                }
              >
                {entry}
              </button>
            ),
          )}
          <button type="button" className={navButton} onClick={() => go(page + 1)} disabled={page >= pageCount} aria-label="Next page">
            Next
            <ChevronRight size={14} />
          </button>
        </div>
      ) : null}
    </nav>
  );
}

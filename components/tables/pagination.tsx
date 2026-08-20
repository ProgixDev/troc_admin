"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { ease } from "@/lib/motion";

function pageWindow(page: number, pages: number) {
  const window: number[] = [];
  const start = Math.max(1, Math.min(page - 1, pages - 2));
  for (let i = start; i < start + 3 && i <= pages; i += 1) window.push(i);
  return window;
}

export function Pagination({
  page,
  pages,
  total,
  from,
  to,
  onPageChange,
}: {
  page: number;
  pages: number;
  total: number;
  from: number;
  to: number;
  onPageChange: (page: number) => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.06] px-4 py-3 sm:px-5">
      <p className="text-[12.5px] text-muted">
        <span className="num font-medium text-ink">
          {from}–{to}
        </span>{" "}
        sur <span className="num font-medium text-ink">{total}</span>
      </p>

      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page === 1}
          aria-label="Page précédente"
          className="focus-ring grid size-9 place-items-center rounded-xl text-muted transition-colors duration-150 hover:bg-sunken hover:text-ink active:scale-95 disabled:pointer-events-none disabled:opacity-35"
        >
          <ChevronLeft strokeWidth={1.6} className="size-[18px]" />
        </button>

        <div className="flex items-center gap-1">
          {pageWindow(page, pages).map((value) => {
            const active = value === page;
            return (
              <button
                key={value}
                onClick={() => onPageChange(value)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "focus-ring relative grid size-9 place-items-center rounded-xl text-[13px] font-medium transition-colors duration-150 active:scale-95",
                  active ? "text-navy" : "text-muted hover:bg-sunken hover:text-ink",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="page-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-blue-soft"
                  />
                )}
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={value}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease }}
                    className="num"
                  >
                    {value}
                  </motion.span>
                </AnimatePresence>
              </button>
            );
          })}
        </div>

        <button
          onClick={() => onPageChange(Math.min(pages, page + 1))}
          disabled={page >= pages}
          aria-label="Page suivante"
          className="focus-ring grid size-9 place-items-center rounded-xl text-muted transition-colors duration-150 hover:bg-sunken hover:text-ink active:scale-95 disabled:pointer-events-none disabled:opacity-35"
        >
          <ChevronRight strokeWidth={1.6} className="size-[18px]" />
        </button>
      </div>
    </div>
  );
}

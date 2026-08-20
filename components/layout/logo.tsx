import { cn } from "@/lib/utils";

/** Brand mark: the two interlocking arrows of the troc, navy over orange. */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "grid size-9 shrink-0 place-items-center rounded-xl bg-navy shadow-brand",
        className,
      )}
    >
      <svg viewBox="0 0 24 24" fill="none" className="size-[18px]" aria-hidden>
        <path
          d="M4 9h13.5M14 5.5 17.5 9 14 12.5"
          stroke="white"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20 15H6.5M10 11.5 6.5 15 10 18.5"
          stroke="rgb(255 107 53)"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

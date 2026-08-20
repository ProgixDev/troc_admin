import { cn, initials } from "@/lib/utils";

/**
 * Monogram avatar. Deterministic tint picked from the name so the same person
 * always reads the same across tables, feeds and slide-overs.
 */
const tints = [
  "bg-blue-soft text-navy",
  "bg-orange-soft text-orange-dark",
  "bg-positive/[0.10] text-positive",
  "bg-navy/[0.07] text-navy-dark",
];

export function Avatar({
  name,
  size = "md",
  className,
}: {
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const tint = tints[[...name].reduce((sum, char) => sum + char.charCodeAt(0), 0) % tints.length];
  const sizes = {
    sm: "size-7 text-[11px]",
    md: "size-9 text-[12.5px]",
    lg: "size-11 text-sm",
  };

  return (
    <span
      aria-hidden
      className={cn(
        "grid shrink-0 place-items-center rounded-full font-display font-semibold tracking-[-0.01em]",
        sizes[size],
        tint,
        className,
      )}
    >
      {initials(name)}
    </span>
  );
}

"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { MoreHorizontal } from "lucide-react";

import { NAV_ITEMS } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { ease, spring } from "@/lib/motion";
import { Logo } from "./logo";
import { useShellMetrics } from "./use-shell-metrics";

const primary = NAV_ITEMS.slice(0, 4);
const secondary = NAV_ITEMS.slice(4);

/** ≤768px: the rail becomes a bottom bar, with the tail of the nav in a drawer. */
export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const { badgeFor } = useShellMetrics();
  const secondaryActive = secondary.some((item) => item.href === pathname);

  React.useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <nav className="glass pb-safe fixed inset-x-0 bottom-0 z-50 border-t border-black/[0.06] md:hidden">
        <ul className="grid grid-cols-5">
          {primary.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            const badge = badgeFor(item.href) ?? item.badge;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="focus-ring relative flex h-16 flex-col items-center justify-center gap-1 px-1"
                >
                  {active && (
                    <motion.span
                      layoutId="mobile-pill"
                      transition={spring}
                      className="absolute inset-x-2 inset-y-2 -z-10 rounded-2xl bg-page shadow-subtle"
                    />
                  )}
                  <span className="relative">
                    <Icon
                      strokeWidth={1.6}
                      className={cn(
                        "size-[21px] transition-colors duration-150",
                        active ? "text-navy" : "text-faint",
                      )}
                    />
                    {badge ? (
                      <span className="absolute -right-1 -top-0.5 size-1.5 rounded-full bg-orange" />
                    ) : null}
                  </span>
                  <span
                    className={cn(
                      "max-w-full truncate text-[10.5px] font-medium leading-none transition-colors duration-150",
                      active ? "text-navy" : "text-faint",
                    )}
                  >
                    {item.label.split(" ")[0]}
                  </span>
                </Link>
              </li>
            );
          })}

          <li>
            <button
              onClick={() => setOpen(true)}
              aria-label="Plus de sections"
              className="focus-ring relative flex h-16 w-full flex-col items-center justify-center gap-1 px-1 active:scale-95"
            >
              <MoreHorizontal
                strokeWidth={1.6}
                className={cn("size-[21px]", secondaryActive ? "text-navy" : "text-faint")}
              />
              <span
                className={cn(
                  "text-[10.5px] font-medium leading-none",
                  secondaryActive ? "text-navy" : "text-faint",
                )}
              >
                Plus
              </span>
            </button>
          </li>
        </ul>
      </nav>

      <Dialog.Root open={open} onOpenChange={setOpen}>
        <AnimatePresence>
          {open && (
            <Dialog.Portal forceMount>
              <Dialog.Overlay asChild forceMount>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease }}
                  className="fixed inset-0 z-[80] bg-ink/25 backdrop-blur-[6px] md:hidden"
                />
              </Dialog.Overlay>
              <Dialog.Content asChild forceMount>
                <motion.div
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "100%" }}
                  transition={spring}
                  className="pb-safe fixed inset-x-0 bottom-0 z-[90] rounded-t-3xl border-t border-black/[0.06] bg-page p-5 shadow-pop will-change-transform focus:outline-none md:hidden"
                >
                  <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-black/[0.09]" />
                  <div className="mb-4 flex items-center gap-3">
                    <Logo />
                    <div>
                      <Dialog.Title className="font-display text-[15px] font-semibold tracking-[-0.02em] text-ink">
                        Troc Travail
                      </Dialog.Title>
                      <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-faint">
                        Back-office
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-1 pb-4">
                    {secondary.map((item) => {
                      const active = pathname === item.href;
                      const Icon = item.icon;
                      const badge = badgeFor(item.href) ?? item.badge;
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className={cn(
                              "focus-ring flex h-12 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors duration-150",
                              active ? "bg-sunken text-navy" : "text-muted active:bg-sunken",
                            )}
                          >
                            <Icon
                              strokeWidth={1.6}
                              className={cn("size-[19px]", active ? "text-navy" : "text-faint")}
                            />
                            <span className="flex-1">{item.label}</span>
                            {badge ? (
                              <span className="num rounded-full bg-orange/[0.12] px-1.5 py-0.5 text-[11px] font-semibold text-orange-dark">
                                {badge}
                              </span>
                            ) : null}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </motion.div>
              </Dialog.Content>
            </Dialog.Portal>
          )}
        </AnimatePresence>
      </Dialog.Root>
    </>
  );
}

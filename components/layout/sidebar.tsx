"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { PanelLeftClose, PanelLeftOpen, Sparkles } from "lucide-react";

import { NAV_ITEMS } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { formatNumber, formatPercent } from "@/lib/utils/format";
import { ease, spring } from "@/lib/motion";
import { Logo } from "./logo";
import { useShellMetrics } from "./use-shell-metrics";

/**
 * Fixed rail, visible from `md` up. Between `md` and `lg` it is locked to
 * icon-only; above `lg` the admin controls it.
 *
 * The open/collapsed width switch is intentionally instant — width is not a
 * GPU-composited property, so animating it would jank the whole shell. The
 * perceived motion comes from the labels (opacity + x) and the active pill,
 * which are pure transform/opacity.
 */
export function Sidebar({
  collapsed,
  onToggle,
  lockedCollapsed,
}: {
  collapsed: boolean;
  onToggle: () => void;
  lockedCollapsed: boolean;
}) {
  const pathname = usePathname();
  const { badgeFor, conversionRate, subscribers, accounts } = useShellMetrics();

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-40 hidden shrink-0 flex-col border-r border-black/[0.06] bg-panel/80 backdrop-blur-xl md:flex",
        collapsed ? "w-[76px]" : "w-[264px]",
      )}
    >
      <div className={cn("flex h-[72px] items-center gap-3 px-4", collapsed && "justify-center px-0")}>
        <Logo />
        <AnimatePresence initial={false}>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -6 }}
              transition={{ duration: 0.18, ease }}
              className="min-w-0"
            >
              <p className="truncate font-display text-[15px] font-semibold tracking-[-0.02em] text-ink">
                Troc Travail
              </p>
              <p className="truncate text-[11px] font-medium uppercase tracking-[0.12em] text-faint">
                Back-office
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <nav className="no-scrollbar flex-1 overflow-y-auto px-3 py-2">
        {!collapsed && (
          <p className="px-3 pb-2 pt-3 text-[11px] font-medium uppercase tracking-[0.12em] text-faint">
            Pilotage
          </p>
        )}
        <ul className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            const badge = badgeFor(item.href) ?? item.badge;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  title={collapsed ? item.label : undefined}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "focus-ring group relative flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors duration-150",
                    collapsed && "justify-center px-0",
                    active ? "text-navy" : "text-muted hover:text-ink",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="sidebar-pill"
                      transition={spring}
                      className="absolute inset-0 -z-10 rounded-xl bg-page shadow-subtle ring-1 ring-inset ring-navy/[0.07]"
                    />
                  )}
                  {!active && (
                    <span className="absolute inset-0 -z-10 rounded-xl bg-transparent transition-colors duration-150 group-hover:bg-black/[0.035]" />
                  )}

                  <Icon
                    strokeWidth={1.6}
                    className={cn(
                      "size-[19px] shrink-0 transition-colors duration-150",
                      active ? "text-navy" : "text-faint group-hover:text-navy",
                    )}
                  />

                  <AnimatePresence initial={false}>
                    {!collapsed && (
                      <motion.span
                        initial={{ opacity: 0, x: -4 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -4 }}
                        transition={{ duration: 0.16, ease }}
                        className="flex min-w-0 flex-1 items-center justify-between gap-2"
                      >
                        <span className="truncate">{item.label}</span>
                        {badge ? (
                          <span className="num rounded-full bg-orange/[0.12] px-1.5 py-0.5 text-[11px] font-semibold text-orange-dark">
                            {badge}
                          </span>
                        ) : null}
                      </motion.span>
                    )}
                  </AnimatePresence>

                  {collapsed && badge ? (
                    <span className="absolute right-3 top-2.5 size-1.5 rounded-full bg-orange" />
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className={cn("space-y-3 p-3", collapsed && "px-2")}>
        <AnimatePresence initial={false}>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.18, ease }}
              className="rounded-2xl border border-black/[0.06] bg-page p-4 shadow-subtle"
            >
              <div className="flex items-center gap-2">
                <Sparkles strokeWidth={1.6} className="size-4 text-orange" />
                <p className="font-display text-[13px] font-semibold tracking-[-0.01em] text-ink">
                  Conversion Premium
                </p>
              </div>
              <p className="num mt-2 text-[26px] font-semibold leading-none text-ink">
                {conversionRate === null ? "—" : formatPercent(conversionRate)}
              </p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-sunken">
                <div
                  style={{ width: `${Math.min(Math.max(conversionRate ?? 0, 0), 100)}%` }}
                  className="enter-fade h-full rounded-full bg-gradient-to-r from-navy to-blue"
                />
              </div>
              <p className="mt-2 text-[12px] leading-relaxed text-muted">
                {subscribers === null || accounts === null
                  ? "Abonnés Premium sur le total des comptes."
                  : `${formatNumber(subscribers)} abonné(s) sur ${formatNumber(accounts)} compte(s).`}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {!lockedCollapsed && (
          <button
            onClick={onToggle}
            aria-label={collapsed ? "Déplier le menu" : "Replier le menu"}
            className={cn(
              "focus-ring flex h-10 w-full items-center gap-3 rounded-xl px-3 text-[13px] font-medium text-muted transition-colors duration-150 hover:bg-black/[0.035] hover:text-ink active:scale-[0.98]",
              collapsed && "justify-center px-0",
            )}
          >
            {collapsed ? (
              <PanelLeftOpen strokeWidth={1.6} className="size-[18px]" />
            ) : (
              <PanelLeftClose strokeWidth={1.6} className="size-[18px]" />
            )}
            {!collapsed && <span>Replier</span>}
          </button>
        )}
      </div>
    </aside>
  );
}

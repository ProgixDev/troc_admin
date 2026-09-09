"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Bell, ChevronRight, LogOut, Search, Settings, ShieldCheck } from "lucide-react";

import { getPageMeta } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { ease } from "@/lib/motion";
import { useShellMetrics } from "./use-shell-metrics";
import { ADMIN_ROLE_LABELS, signOut, type AdminAccount } from "@/features/auth";
import { Avatar } from "@/components/ui/avatar";
import {
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownLabel,
  DropdownSeparator,
  DropdownTrigger,
} from "@/components/ui/dropdown";
import { Logo } from "./logo";

type ShellNotification = {
  id: string;
  title: string;
  meta: string;
  tone: "orange" | "navy";
  href: string;
};

const plural = (n: number) => (n > 1 ? "s" : "");

/** Live alerts from the "what needs a human" queue counts. */
function buildNotifications(
  queues: ReturnType<typeof useShellMetrics>["queues"],
): ShellNotification[] {
  if (!queues) return [];
  const items: ShellNotification[] = [];
  if (queues.openDisputes > 0) {
    items.push({
      id: "disputes",
      title: `${queues.openDisputes} signalement${plural(queues.openDisputes)} en attente de décision`,
      meta: "Litiges ouverts par des membres",
      tone: "orange",
      href: "/disputes",
    });
  }
  if (queues.reportedListings > 0) {
    items.push({
      id: "reported",
      title: `${queues.reportedListings} annonce${plural(queues.reportedListings)} signalée${plural(queues.reportedListings)}`,
      meta: "Modération recommandée",
      tone: "navy",
      href: "/listings",
    });
  }
  if (queues.pendingListings > 0) {
    items.push({
      id: "pending-listings",
      title: `${queues.pendingListings} annonce${plural(queues.pendingListings)} à modérer`,
      meta: "En attente de validation",
      tone: "navy",
      href: "/moderation",
    });
  }
  if (queues.pendingProfiles > 0) {
    items.push({
      id: "pending-profiles",
      title: `${queues.pendingProfiles} profil${plural(queues.pendingProfiles)} à valider`,
      meta: "Nouveaux comptes",
      tone: "navy",
      href: "/users",
    });
  }
  return items;
}

export function Topbar({
  onOpenSearch,
  account,
}: {
  onOpenSearch: () => void;
  account: AdminAccount;
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const meta = getPageMeta(pathname);
  const { queues } = useShellMetrics();
  const notifications = React.useMemo(() => buildNotifications(queues), [queues]);

  const handleSignOut = async () => {
    await signOut();
    window.location.assign("/login");
  };

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-30 transition-colors duration-200 ease-brand",
        scrolled ? "glass border-b border-black/[0.06]" : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="flex h-[72px] items-center gap-3 px-4 sm:gap-4 sm:px-6 lg:px-8">
        <Link href="/" className="focus-ring rounded-xl md:hidden" aria-label="Accueil">
          <Logo />
        </Link>

        <nav aria-label="Fil d'Ariane" className="hidden min-w-0 items-center gap-1.5 md:flex">
          <span className="text-[13px] font-medium text-faint">Administration</span>
          <ChevronRight strokeWidth={1.6} className="size-3.5 shrink-0 text-faint/70" />
          <span className="truncate font-display text-[14px] font-semibold tracking-[-0.01em] text-ink">
            {meta.title}
          </span>
        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-2.5">
          <button
            onClick={onOpenSearch}
            className="focus-ring group hidden h-10 w-[240px] items-center gap-2.5 rounded-xl border border-black/[0.06] bg-page/70 px-3.5 text-left text-[13px] text-faint shadow-subtle transition-colors duration-150 hover:border-black/[0.1] hover:text-muted lg:flex xl:w-[300px]"
          >
            <Search strokeWidth={1.6} className="size-4 shrink-0 transition-colors duration-150 group-hover:text-navy" />
            <span className="flex-1 truncate">Rechercher…</span>
            <kbd className="shrink-0 rounded-md border border-black/[0.06] bg-sunken px-1.5 py-0.5 text-[11px] font-medium">
              ⌘K
            </kbd>
          </button>

          <button
            onClick={onOpenSearch}
            aria-label="Rechercher"
            className="focus-ring grid size-10 place-items-center rounded-xl border border-black/[0.06] bg-page/70 text-muted shadow-subtle transition-colors duration-150 hover:text-navy active:scale-95 lg:hidden"
          >
            <Search strokeWidth={1.6} className="size-[18px]" />
          </button>

          <Dropdown>
            <DropdownTrigger asChild>
              <button
                aria-label="Notifications"
                className="focus-ring relative grid size-10 place-items-center rounded-xl border border-black/[0.06] bg-page/70 text-muted shadow-subtle transition-colors duration-150 hover:text-navy active:scale-95 data-[state=open]:text-navy"
              >
                <Bell strokeWidth={1.6} className="size-[18px]" />
                {notifications.length > 0 && (
                  <span className="absolute right-2.5 top-2.5 flex size-2">
                    <span className="absolute inline-flex size-full animate-pulse-ring rounded-full bg-orange/70" />
                    <span className="relative inline-flex size-2 rounded-full bg-orange" />
                  </span>
                )}
              </button>
            </DropdownTrigger>
            <DropdownContent className="w-[300px]">
              <DropdownLabel>Notifications</DropdownLabel>
              {notifications.length === 0 ? (
                <div className="px-3 py-2.5 text-[13px] text-muted">
                  Aucune alerte pour le moment.
                </div>
              ) : (
                notifications.map((item) => (
                  <DropdownItem key={item.id} asChild className="items-start py-2.5">
                    <Link href={item.href}>
                      <span
                        className={cn(
                          "mt-1.5 size-1.5 shrink-0 rounded-full",
                          item.tone === "orange" ? "bg-orange" : "bg-navy/50",
                        )}
                      />
                      <span className="min-w-0">
                        <span className="block truncate text-[13px] font-medium text-ink">{item.title}</span>
                        <span className="block truncate text-[12px] text-muted">{item.meta}</span>
                      </span>
                    </Link>
                  </DropdownItem>
                ))
              )}
              <DropdownSeparator />
              <DropdownItem asChild>
                <Link href="/disputes">
                  <ShieldCheck strokeWidth={1.6} />
                  Ouvrir la modération
                </Link>
              </DropdownItem>
            </DropdownContent>
          </Dropdown>

          <Dropdown>
            <DropdownTrigger asChild>
              <button className="focus-ring flex items-center gap-2.5 rounded-xl border border-black/[0.06] bg-page/70 py-1 pl-1 pr-1 shadow-subtle transition-colors duration-150 hover:bg-page active:scale-[0.98] sm:pr-3">
                <Avatar name={account.name} size="md" />
                <span className="hidden text-left sm:block">
                  <span className="block text-[13px] font-medium leading-tight text-ink">
                    {account.name}
                  </span>
                  <span className="block text-[11.5px] leading-tight text-faint">
                    {ADMIN_ROLE_LABELS[account.role]}
                  </span>
                </span>
              </button>
            </DropdownTrigger>
            <DropdownContent className="w-[220px]">
              <DropdownLabel>{account.email}</DropdownLabel>
              <DropdownItem asChild>
                <Link href="/settings">
                  <Settings strokeWidth={1.6} />
                  Réglages
                </Link>
              </DropdownItem>
              <DropdownSeparator />
              <DropdownItem tone="danger" onSelect={handleSignOut}>
                <LogOut strokeWidth={1.6} />
                Se déconnecter
              </DropdownItem>
            </DropdownContent>
          </Dropdown>
        </div>
      </div>

      <motion.div
        initial={false}
        animate={{ opacity: scrolled ? 1 : 0 }}
        transition={{ duration: 0.2, ease }}
        className="pointer-events-none absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-black/[0.08] to-transparent"
      />
    </header>
  );
}

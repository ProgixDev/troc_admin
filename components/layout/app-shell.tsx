"use client";

import * as React from "react";

import { useMediaQuery } from "@/lib/hooks/use-media-query";
import { APP_CONFIG } from "@/config";
import type { AdminAccount } from "@/features/auth";
import { CommandPalette } from "./command-palette";
import { MobileNav } from "./mobile-nav";
import { PageTransition } from "./page-transition";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";

const STORAGE_KEY = APP_CONFIG.storageKeys.sidebarCollapsed;

export function AppShell({
  children,
  account,
}: {
  children: React.ReactNode;
  account: AdminAccount;
}) {
  /** ≤1024px the rail is icon-only whatever the stored preference says. */
  const lockedCollapsed = useMediaQuery("(max-width: 1023px)");
  const [preference, setPreference] = React.useState(false);
  const [paletteOpen, setPaletteOpen] = React.useState(false);

  React.useEffect(() => {
    setPreference(window.localStorage.getItem(STORAGE_KEY) === "1");
  }, []);

  const collapsed = lockedCollapsed || preference;

  const toggle = React.useCallback(() => {
    setPreference((prev) => {
      window.localStorage.setItem(STORAGE_KEY, prev ? "0" : "1");
      return !prev;
    });
  }, []);

  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div
      style={{ ["--rail" as string]: collapsed ? "76px" : "264px" }}
      className="min-h-screen"
    >
      <Sidebar collapsed={collapsed} onToggle={toggle} lockedCollapsed={lockedCollapsed} />
      <MobileNav />

      <div className="md:pl-[var(--rail)]">
        <Topbar onOpenSearch={() => setPaletteOpen(true)} account={account} />
        <main className="px-4 pb-28 pt-2 sm:px-6 sm:pb-16 lg:px-8">
          <div className="mx-auto w-full max-w-[1360px]">
            <PageTransition>{children}</PageTransition>
          </div>
        </main>
      </div>

      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
    </div>
  );
}

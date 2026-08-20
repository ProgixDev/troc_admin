"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { CornerDownLeft, Search } from "lucide-react";

import { navItems } from "@/lib/nav";
import { disputes, listings, submissions, users } from "@/lib/data";
import { cn } from "@/lib/utils";
import { ease, spring } from "@/lib/motion";

interface Command {
  id: string;
  label: string;
  hint: string;
  group: string;
  href: string;
}

/** Flattened index: sections first, then the records an admin actually hunts for. */
const commands: Command[] = [
  ...navItems.map((item) => ({
    id: `nav-${item.href}`,
    label: item.label,
    hint: "Section",
    group: "Navigation",
    href: item.href,
  })),
  ...users.slice(0, 10).map((user) => ({
    id: `user-${user.id}`,
    label: user.name,
    hint: `${user.city} · ${user.plan === "premium" ? "Premium" : "Freemium"}`,
    group: "Utilisateurs",
    href: "/users",
  })),
  ...listings.slice(0, 10).map((listing) => ({
    id: `listing-${listing.id}`,
    label: listing.title,
    hint: `${listing.category} · ${listing.city}`,
    group: "Annonces",
    href: "/listings",
  })),
  ...submissions
    .filter((submission) => submission.status === "pending")
    .map((submission) => ({
      id: `submission-${submission.id}`,
      label: submission.title,
      hint: `${submission.author} · en attente de validation`,
      group: "Validation",
      href: "/moderation",
    })),
  ...disputes.map((dispute) => ({
    id: `dispute-${dispute.id}`,
    label: `${dispute.reference} — ${dispute.reason}`,
    hint: `${dispute.reporter} → ${dispute.reported}`,
    group: "Litiges",
    href: "/disputes",
  })),
];

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const [query, setQuery] = React.useState("");
  const [cursor, setCursor] = React.useState(0);

  const results = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const matched = q
      ? commands.filter(
          (command) =>
            command.label.toLowerCase().includes(q) || command.hint.toLowerCase().includes(q),
        )
      : commands.filter((command) => command.group === "Navigation");
    return matched.slice(0, 8);
  }, [query]);

  React.useEffect(() => setCursor(0), [query]);
  React.useEffect(() => {
    if (open) setQuery("");
  }, [open]);

  const run = React.useCallback(
    (command?: Command) => {
      if (!command) return;
      onOpenChange(false);
      router.push(command.href);
    },
    [onOpenChange, router],
  );

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setCursor((c) => (c + 1) % Math.max(results.length, 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setCursor((c) => (c - 1 + results.length) % Math.max(results.length, 1));
    } else if (event.key === "Enter") {
      event.preventDefault();
      run(results[cursor]);
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease }}
                className="fixed inset-0 z-[80] bg-ink/25 backdrop-blur-[6px]"
              />
            </Dialog.Overlay>
            <Dialog.Content asChild forceMount>
              <motion.div
                /* Same rule as Modal: horizontal centring is a motion value,
                   because Framer's inline transform beats `-translate-x-1/2`. */
                initial={{ opacity: 0, scale: 0.97, x: "-50%", y: -8 }}
                animate={{ opacity: 1, scale: 1, x: "-50%", y: 0 }}
                exit={{ opacity: 0, scale: 0.98, x: "-50%", y: -6 }}
                transition={spring}
                onKeyDown={onKeyDown}
                className="fixed left-1/2 top-[12vh] z-[90] flex max-h-[76vh] w-[calc(100vw-2rem)] max-w-[560px] flex-col overflow-hidden rounded-3xl border border-black/[0.06] bg-page shadow-pop will-change-transform focus:outline-none"
              >
                <Dialog.Title className="sr-only">Recherche globale</Dialog.Title>

                <div className="flex items-center gap-3 border-b border-black/[0.06] px-5">
                  <Search strokeWidth={1.6} className="size-[18px] shrink-0 text-faint" />
                  <input
                    autoFocus
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Rechercher un utilisateur, une annonce, un litige…"
                    className="h-14 w-full bg-transparent text-[15px] text-ink outline-none placeholder:text-faint"
                  />
                  <kbd className="hidden shrink-0 rounded-md border border-black/[0.06] bg-sunken px-1.5 py-0.5 text-[11px] font-medium text-faint sm:block">
                    ESC
                  </kbd>
                </div>

                <div className="min-h-0 flex-1 overflow-y-auto p-2">
                  {results.length === 0 && (
                    <p className="px-3 py-8 text-center text-[13px] text-muted">
                      Aucun résultat pour « {query} ».
                    </p>
                  )}

                  {results.map((command, index) => (
                    <button
                      key={command.id}
                      onMouseEnter={() => setCursor(index)}
                      onClick={() => run(command)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-150",
                        index === cursor ? "bg-sunken" : "bg-transparent",
                      )}
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[13.5px] font-medium text-ink">
                          {command.label}
                        </span>
                        <span className="block truncate text-[12px] text-muted">{command.hint}</span>
                      </span>
                      <span className="shrink-0 rounded-md bg-black/[0.04] px-2 py-0.5 text-[11px] font-medium text-faint">
                        {command.group}
                      </span>
                      {index === cursor && (
                        <CornerDownLeft strokeWidth={1.6} className="size-4 shrink-0 text-navy" />
                      )}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-4 border-t border-black/[0.06] bg-panel px-5 py-3 text-[11.5px] text-faint">
                  <span className="flex items-center gap-1.5">
                    <kbd className="rounded border border-black/[0.06] bg-page px-1.5 py-0.5">↑</kbd>
                    <kbd className="rounded border border-black/[0.06] bg-page px-1.5 py-0.5">↓</kbd>
                    naviguer
                  </span>
                  <span className="flex items-center gap-1.5">
                    <kbd className="rounded border border-black/[0.06] bg-page px-1.5 py-0.5">⏎</kbd>
                    ouvrir
                  </span>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}

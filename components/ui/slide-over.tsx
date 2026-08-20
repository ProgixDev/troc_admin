"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";
import { ease, spring } from "@/lib/motion";

/** Right-hand panel over a glass-blurred backdrop, spring entrance. */
export function SlideOverPanel({
  open,
  onOpenChange,
  title,
  subtitle,
  children,
  footer,
  className,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}) {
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
                transition={{ duration: 0.22, ease }}
                className="fixed inset-0 z-[80] bg-ink/20 backdrop-blur-[6px]"
              />
            </Dialog.Overlay>

            <Dialog.Content asChild forceMount>
              <motion.aside
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={spring}
                className={cn(
                  "fixed inset-y-0 right-0 z-[90] flex w-full max-w-[560px] flex-col border-l border-black/[0.06] bg-page shadow-pop will-change-transform focus:outline-none",
                  className,
                )}
              >
                <header className="flex items-start justify-between gap-4 border-b border-black/[0.06] px-5 py-4 sm:px-6 sm:py-5">
                  <div className="min-w-0">
                    <Dialog.Title className="truncate font-display text-[17px] font-semibold tracking-[-0.02em] text-ink">
                      {title}
                    </Dialog.Title>
                    {subtitle && <div className="mt-1 text-[13px] text-muted">{subtitle}</div>}
                  </div>
                  <Dialog.Close
                    aria-label="Fermer le panneau"
                    className="focus-ring grid size-9 shrink-0 place-items-center rounded-xl text-faint transition-colors duration-150 hover:bg-sunken hover:text-ink active:scale-95"
                  >
                    <X strokeWidth={1.6} className="size-[18px]" />
                  </Dialog.Close>
                </header>

                <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-6">{children}</div>

                {footer && (
                  <footer className="glass border-t border-black/[0.06] px-5 py-4 sm:px-6">
                    {footer}
                  </footer>
                )}
              </motion.aside>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}

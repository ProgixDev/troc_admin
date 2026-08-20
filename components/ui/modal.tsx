"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";
import { ease, spring } from "@/lib/motion";

/**
 * Backdrop blur fade-in + panel scale-from-0.96 spring entrance.
 * Radix keeps focus trapping / escape / scroll-lock; Framer owns the motion,
 * so `forceMount` is required on both parts.
 */
export function Modal({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  className,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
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
                transition={{ duration: 0.2, ease }}
                className="fixed inset-0 z-[80] bg-ink/25 backdrop-blur-[6px]"
              />
            </Dialog.Overlay>

            <Dialog.Content asChild forceMount>
              <motion.div
                /* Centring lives in the motion values, not in Tailwind's
                   `-translate-*` classes: Framer writes an inline `transform`
                   that would override them and drop the panel off-centre. */
                initial={{ opacity: 0, scale: 0.96, x: "-50%", y: "-46%" }}
                animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
                exit={{ opacity: 0, scale: 0.97, x: "-50%", y: "-48%" }}
                transition={spring}
                className={cn(
                  /* Height-capped and internally scrollable: a tall body must never
                     push the footer actions outside the viewport. */
                  "fixed left-1/2 top-1/2 z-[90] flex max-h-[calc(100vh-2rem)] w-[calc(100vw-2rem)] max-w-[440px] flex-col overflow-hidden rounded-3xl border border-black/[0.06] bg-page shadow-pop will-change-transform focus:outline-none supports-[height:100dvh]:max-h-[calc(100dvh-2rem)]",
                  className,
                )}
              >
                <div className="flex shrink-0 items-start justify-between gap-4 p-6 pb-0 sm:px-7 sm:pt-7">
                  <div>
                    <Dialog.Title className="font-display text-[18px] font-semibold tracking-[-0.02em] text-ink">
                      {title}
                    </Dialog.Title>
                    {description && (
                      <Dialog.Description className="mt-1.5 text-[13px] leading-relaxed text-muted">
                        {description}
                      </Dialog.Description>
                    )}
                  </div>
                  <Dialog.Close
                    aria-label="Fermer"
                    className="focus-ring -mr-1 -mt-1 grid size-8 shrink-0 place-items-center rounded-lg text-faint transition-colors duration-150 hover:bg-sunken hover:text-ink active:scale-95"
                  >
                    <X strokeWidth={1.6} className="size-[18px]" />
                  </Dialog.Close>
                </div>

                <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-6 pt-5 sm:px-7">
                  {children}
                </div>

                {footer && (
                  <div className="flex shrink-0 flex-wrap justify-end gap-2 border-t border-black/[0.06] p-4 sm:px-7 sm:py-5">
                    {footer}
                  </div>
                )}
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}

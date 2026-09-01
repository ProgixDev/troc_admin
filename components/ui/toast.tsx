"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, Check, Info, X, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { spring } from "@/lib/motion";

export type ToastTone = "success" | "info" | "warning";

interface ToastItem {
  id: number;
  title: string;
  description?: string;
  tone: ToastTone;
  duration: number;
}

interface ToastContextValue {
  toast: (input: { title: string; description?: string; tone?: ToastTone; duration?: number }) => void;
}

const ToastContext = React.createContext<ToastContextValue | null>(null);

export function useToast() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}

const icons: Record<ToastTone, LucideIcon> = {
  success: Check,
  info: Info,
  warning: AlertTriangle,
};

const accents: Record<ToastTone, string> = {
  success: "text-positive",
  info: "text-navy",
  warning: "text-warning",
};

const bars: Record<ToastTone, string> = {
  success: "bg-positive/60",
  info: "bg-navy/50",
  warning: "bg-warning/60",
};

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<ToastItem[]>([]);
  const seq = React.useRef(0);

  const dismiss = React.useCallback((id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toast = React.useCallback<ToastContextValue["toast"]>(
    ({ title, description, tone = "success", duration = 4000 }) => {
      const id = ++seq.current;
      setItems((prev) => [...prev.slice(-2), { id, title, description, tone, duration }]);
      window.setTimeout(() => dismiss(id), duration);
    },
    [dismiss],
  );

  const value = React.useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed inset-x-4 top-4 z-[100] flex flex-col items-end gap-2 sm:inset-x-auto sm:right-6 sm:top-6 sm:w-[360px]">
        <AnimatePresence initial={false}>
          {items.map((item) => {
            const Icon = icons[item.tone];
            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: -16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.97 }}
                transition={spring}
                className="pointer-events-auto w-full overflow-hidden rounded-2xl border border-black/[0.06] bg-page/95 shadow-lift backdrop-blur-xl will-change-transform"
              >
                <div className="flex items-start gap-3 p-4">
                  <span
                    className={cn(
                      "mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-sunken",
                      accents[item.tone],
                    )}
                  >
                    <Icon strokeWidth={2} className="size-3.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13.5px] font-medium leading-snug text-ink">{item.title}</p>
                    {item.description && (
                      <p className="mt-0.5 text-[12.5px] leading-relaxed text-muted">{item.description}</p>
                    )}
                  </div>
                  <button
                    onClick={() => dismiss(item.id)}
                    aria-label="Fermer la notification"
                    className="focus-ring -mr-1 -mt-1 grid size-7 shrink-0 place-items-center rounded-lg text-faint transition-colors duration-150 hover:bg-sunken hover:text-ink active:scale-95"
                  >
                    <X strokeWidth={1.6} className="size-4" />
                  </button>
                </div>
                <motion.div
                  initial={{ scaleX: 1 }}
                  animate={{ scaleX: 0 }}
                  transition={{ duration: item.duration / 1000, ease: "linear" }}
                  className={cn("h-[2px] origin-left will-change-transform", bars[item.tone])}
                />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

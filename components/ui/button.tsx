"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "focus-ring inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-xl font-body font-medium transition-[background-color,color,box-shadow,transform] duration-150 ease-brand active:scale-[0.97] disabled:pointer-events-none disabled:opacity-45 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        /* Brand navy — reserved for the single key CTA of a view. */
        primary: "bg-navy text-white shadow-brand hover:bg-navy-dark",
        /* Orange accent — destructive-adjacent emphasis and highlights only. */
        accent: "bg-orange text-white shadow-[0_8px_22px_-8px_rgb(255_107_53/0.6)] hover:bg-orange-dark",
        secondary: "border border-black/[0.06] bg-page text-ink shadow-subtle hover:bg-sunken",
        ghost: "text-muted hover:bg-sunken hover:text-ink",
        soft: "bg-sunken text-ink hover:bg-black/[0.06]",
        danger: "bg-negative/[0.08] text-negative hover:bg-negative/[0.14]",
        link: "text-navy underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-8 px-3 text-[13px] [&_svg]:size-4",
        md: "h-10 px-4 text-sm [&_svg]:size-[18px]",
        lg: "h-12 px-6 text-[15px] [&_svg]:size-5",
        icon: "size-9 [&_svg]:size-[18px]",
        "icon-sm": "size-8 [&_svg]:size-4",
      },
    },
    defaultVariants: { variant: "secondary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
  },
);
Button.displayName = "Button";

export { buttonVariants };

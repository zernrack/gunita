import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Slot } from "radix-ui";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold leading-tight transition-colors disabled:opacity-60 disabled:cursor-not-allowed [&_svg]:size-5",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-garden hover:bg-foreground",
        secondary:
          "bg-popover text-foreground hover:bg-secondary shadow-garden",
        ghost: "text-foreground hover:bg-secondary",
        outline: "border border-input hover:bg-secondary",
      },
      size: {
        default: "min-h-12 px-5 py-3",
        lg: "min-h-14 px-7 py-4 text-lg gap-3",
        icon: "size-11 shrink-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };

import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@luobingo/shared";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center uppercase tracking-wider rounded-xl border border-transparent bg-clip-padding text-sm font-bold whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-white text-black dark:text-bg-dark border-white/20 border-2 border-b-[4px] active:border-b-transparent active:translate-y-1",
        primary:
          "bg-[#1CB0F6] text-white dark:text-bg-dark border-[#1CB0F6]/50 border-2 border-b-[4px] active:border-b-transparent active:translate-y-1",
        secondary:
          "bg-[#58CC02] text-white dark:text-bg-dark border-[#58CC02]/50 border-2 border-b-[4px] active:border-b-transparent active:translate-y-1",
        destructive:
          "bg-[#EA2B2B] text-white dark:text-bg-dark border-[#EA2B2B]/50 border-2 border-b-[4px] active:border-b-transparent active:translate-y-1",
        outline:
          "bg-transparent text-[#1CB0F6] dark:text-[#1CB0F6]/80 border-2 border-[#1CB0F6]/50 border-b-[4px] active:border-b-transparent active:translate-y-1",
        disabled:
          "bg-[#E5E5E5] text-[#AFAFAF] dark:bg-[#37464F] dark:text-[#52656D] cursor-not-allowed",
        link:
          "bg-transparent text-[#1CB0F6] dark:text-[#1CB0F6]/80 underline uppercase hover:no-underline active:translate-y-0",
        premium:
          "bg-[#1CB0F6] text-white border-[#1CB0F6]/50 border-2 border-b-[4px] active:border-b-transparent active:translate-y-1",
        card:
          "bg-white text-black dark:bg-background dark:text-card-foreground border-2 border-[#37464F] active:border-[#1CB0F6] capitalize",
      },
      size: {
        default: "min-h-[48px] px-10 py-3",
        sm: "h-9 px-3",
        lg: "h-12 px-8",
        icon: "h-10 w-10",
        rounded: "rounded-full min-h-[48px] px-10 py-3",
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
  style,
  disabled,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  const isActualDisabled = disabled || variant === "disabled";

  return (
    <ButtonPrimitive
      data-slot="button"
      disabled={isActualDisabled}
      className={cn(buttonVariants({ variant, size, className }))}
      style={{
        textTransform: variant === "card" ? "capitalize" : "uppercase",
        ...style,
      }}
      {...props}
    />
  );
}

export { Button, buttonVariants };
export default Button;

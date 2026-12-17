import { cn } from "@/lib/utils";

export function BrandWordmark({ dark = false, compact = false, className }) {
  return (
    <div className={cn("inline-flex flex-col items-center select-none", className)}>
      <span
        className={cn(
          "font-serif font-bold tracking-tight leading-none",
          compact ? "text-xl" : "text-2xl",
          dark ? "text-cream" : "text-brand-navy"
        )}
      >
        Lorensbakery
      </span>
      <span
        className={cn(
          "my-1 h-px w-full",
          dark ? "bg-cream/40" : "bg-brand-navy/85"
        )}
      />
      <span
        className={cn(
          "font-sans font-medium uppercase leading-none",
          compact ? "text-[8px] tracking-[0.2em]" : "text-[9px] tracking-[0.24em]",
          dark ? "text-gold" : "text-ink-secondary"
        )}
      >
        BREAD AND CAKE
      </span>
    </div>
  );
}

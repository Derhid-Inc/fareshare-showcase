import { sanitizeHref, isExternalHref } from "@/lib/security";
import { cn } from "@/lib/utils";

interface GlassButtonProps {
  children: React.ReactNode;
  href?: string;
  className?: string;
}

export function GlassButton({ children, href = "#flow", className }: GlassButtonProps) {
  const safeHref = sanitizeHref(href, "#flow");
  const external = isExternalHref(safeHref);

  return (
    <a
      href={safeHref}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={cn(
        "inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-accent-line px-6 text-[15px] font-medium text-ink",
        "transition-[background-color,transform] duration-150 hover:bg-accent-soft active:scale-[0.985]",
        className,
      )}
    >
      {children}
    </a>
  );
}

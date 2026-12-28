import { ArrowLeft } from "lucide-react";
import { FareShareWordmark } from "@/components/FareShareLogo";
import { SafeLink } from "@/components/ui/SafeLink";
import { cn } from "@/lib/utils";

export function BackToFareShare({ className }: { className?: string }) {
  return (
    <SafeLink
      href="/"
      aria-label="Back to FareShare"
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-ink-muted transition-colors group-hover:border-accent-line group-hover:bg-accent-soft group-hover:text-accent">
        <ArrowLeft size={18} aria-hidden="true" />
      </span>
      <FareShareWordmark />
    </SafeLink>
  );
}

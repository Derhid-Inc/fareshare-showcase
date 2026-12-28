import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

/** Web versions of the mobile app's CalmChrome primitives. */

export function HubSection({
  title,
  children,
  className,
  compact = false,
}: {
  title: string;
  children: ReactNode;
  className?: string;
  compact?: boolean;
}) {
  return (
    <div className={cn("flex flex-col", compact ? "gap-1.5" : "gap-2", className)}>
      <p className={cn("ml-1 font-bold uppercase tracking-[0.05em] text-ink-soft", compact ? "text-[9px]" : "text-xs")}>{title}</p>
      <div className={cn("app-card flex flex-col gap-1", compact ? "p-1.5" : "flex-1 p-2")}>{children}</div>
    </div>
  );
}

export function WorkRow({
  title,
  subtitle,
  amount,
  amountClassName,
  leading,
  trailing,
  compact = false,
}: {
  title: string;
  subtitle?: string;
  amount?: string;
  amountClassName?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-center rounded-[20px] border border-line bg-card",
        compact ? "gap-2 px-2.5 py-2" : "gap-3 p-3",
      )}
    >
      {leading ? <div className="shrink-0">{leading}</div> : null}
      <div className="min-w-0 flex-1">
        <p className={cn("font-bold text-ink", compact ? "text-[12px] leading-tight" : "text-[15px]")}>
          {title}
        </p>
        {subtitle ? (
          <p className={cn("mt-0.5 text-ink-soft", compact ? "text-[10px] leading-snug" : "text-xs")}>
            {subtitle}
          </p>
        ) : null}
      </div>
      {amount ? (
        <span className={cn("shrink-0 font-bold", compact ? "text-[12px]" : "text-[15px]", amountClassName ?? "text-ink")}>
          {amount}
        </span>
      ) : null}
      {trailing}
    </div>
  );
}

export function RowMark({ icon: Icon, compact = false }: { icon: LucideIcon; compact?: boolean }) {
  return (
    <span
      className={cn(
        "flex items-center justify-center rounded-full border border-accent-line bg-accent-soft text-accent",
        compact ? "h-7 w-7" : "h-9 w-9",
      )}
    >
      <Icon size={compact ? 13 : 17} aria-hidden="true" />
    </span>
  );
}

export function Avatar({
  name,
  size = 28,
  ring = "#10b981",
}: {
  name: string;
  size?: number;
  ring?: string;
}) {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  return (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center justify-center rounded-full bg-card font-bold text-ink"
      style={{
        width: size,
        height: size,
        border: `2px solid ${ring}`,
        fontSize: Math.max(8, Math.min(12, size * 0.38)),
      }}
    >
      {initials}
    </span>
  );
}

export function SelectMark({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border-[1.5px]",
        on ? "border-accent bg-accent text-canvas" : "border-line-strong bg-white/[0.04]",
      )}
    >
      {on ? <Check size={11} strokeWidth={3} /> : null}
    </span>
  );
}

export function CountBadge({ count }: { count: number }) {
  return (
    <span className="inline-flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-negative px-0.5 text-[8px] font-bold leading-none text-white">
      {count}
    </span>
  );
}

export function Segment<T extends string>({
  options,
  value,
  onChange,
  label,
  compact = false,
}: {
  options: Array<{ id: T; label: string; icon?: LucideIcon; badge?: number }>;
  value: T;
  onChange: (next: T) => void;
  label: string;
  compact?: boolean;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex gap-1 rounded-full border border-line bg-white/[0.04] p-1"
    >
      {options.map((option) => {
        const selected = option.id === value;
        const Icon = option.icon;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.id)}
            className={cn(
              "flex flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full border font-semibold transition-colors",
              compact ? "min-h-7 px-1.5 text-[10px]" : "min-h-10 px-3 text-sm",
              selected
                ? "border-accent-line bg-card text-accent shadow-[0_2px_8px_rgba(16,185,129,0.08)]"
                : "border-transparent text-ink-muted hover:text-ink",
            )}
          >
            {Icon ? <Icon size={compact ? 12 : 15} strokeWidth={selected ? 2.4 : 2} aria-hidden="true" /> : null}
            {option.label}
            {option.badge ? <CountBadge count={option.badge} /> : null}
          </button>
        );
      })}
    </div>
  );
}

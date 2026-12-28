import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Phone({
  children,
  label,
  className,
}: {
  children: ReactNode;
  label: string;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "relative mx-auto w-full max-w-[320px] rounded-[44px] border border-line-strong bg-[#050506] p-2 shadow-[0_24px_60px_rgba(0,0,0,0.55)]",
        className,
      )}
    >
      <div className="relative flex h-[620px] flex-col overflow-hidden rounded-[36px] bg-canvas">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-40 flex h-9 items-center justify-between px-6 text-[10px] font-semibold text-ink">
          <span>9:41</span>
          <span className="absolute left-1/2 top-2 h-5 w-20 -translate-x-1/2 rounded-full bg-black" />
          <span className="h-2 w-4 rounded-[3px] border border-ink/60 p-px">
            <span className="block h-full w-3/4 rounded-[1px] bg-ink" />
          </span>
        </div>
        <div className="relative min-h-0 flex-1">{children}</div>
      </div>
    </div>
  );
}

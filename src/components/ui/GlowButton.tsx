"use client";

import { sanitizeHref, isExternalHref } from "@/lib/security";
import { cn } from "@/lib/utils";

interface GlowButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  size?: "md" | "lg";
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export function GlowButton({
  children,
  href = "#cta",
  onClick,
  className,
  size = "md",
  type = "button",
  disabled = false,
}: GlowButtonProps) {
  const safeHref = sanitizeHref(href, "#cta");
  const external = isExternalHref(safeHref);
  const classes = cn(
    "app-primary inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-[transform,opacity,filter] duration-150",
    "hover:brightness-105 active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-55",
    size === "lg" ? "min-h-12 px-7 text-base" : "min-h-11 px-5 text-[15px]",
    className,
  );

  if (onClick || type !== "button") {
    return (
      <button type={type} onClick={onClick} disabled={disabled} className={classes}>
        {children}
      </button>
    );
  }

  return (
    <a
      href={safeHref}
      className={classes}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}

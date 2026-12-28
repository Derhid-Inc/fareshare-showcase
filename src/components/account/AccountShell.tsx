import { BackToFareShare } from "@/components/BackToFareShare";

interface AccountShellProps {
  title: string;
  description?: string;
  children: React.ReactNode;
}

export function AccountShell({ title, description, children }: AccountShellProps) {
  return (
    <div className="min-h-full bg-canvas text-ink">
      <header className="site-shell py-4">
        <BackToFareShare />
      </header>
      <main className="mx-auto max-w-lg px-6 py-10">
        <h1
          className="font-display text-2xl font-bold text-ink"
          style={{ fontFamily: "var(--font-syne)" }}
        >
          {title}
        </h1>
        {description ? (
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">{description}</p>
        ) : null}
        <div className="mt-8">{children}</div>
      </main>
    </div>
  );
}

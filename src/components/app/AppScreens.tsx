"use client";

import { useState, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Activity,
  ArrowDownLeft,
  ArrowLeft,
  ArrowUpDown,
  ArrowUpRight,
  Bell,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Copy,
  History,
  House,
  ImageUp,
  Inbox,
  Keyboard,
  Lock,
  Mail,
  Plus,
  ReceiptText,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  UserCircle,
  UserPlus,
  Users,
  Wallet,
  X,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, CountBadge, HubSection, RowMark, Segment, SelectMark, WorkRow } from "./Calm";

export type ScreenId = "home" | "items" | "scan" | "review" | "assign" | "pay" | "activity" | "account" | "friends";

const TAX = 0.13;
const money = (value: number) => `$${value.toFixed(2)}`;
const round = (value: number) => Math.round(value * 100) / 100;

const RECEIPT = {
  merchant: "Cedar Table Kitchen",
  date: "2026-12-18",
  short: "Dec 18",
  items: [
    { id: "appetizer", name: "Shared appetizer", base: 14 },
    { id: "pasta", name: "Pasta bowl", base: 18 },
    { id: "salad", name: "Seasonal salad", base: 12 },
    { id: "water", name: "Sparkling water", base: 4 },
  ],
};
const withTax = (base: number) => round(base * (1 + TAX));
const RECEIPT_TOTAL = round(RECEIPT.items.reduce((sum, item) => sum + withTax(item.base), 0));

const PEOPLE = ["You", "Alex", "Sam", "Jordan"];
const TO_PAY = { merchant: "Northside Grocers", from: "Jordan", total: 18.4 };
const OWED = round(withTax(18) + withTax(12));

type Nav = (screen: ScreenId) => void;

function ScreenBody({ children, tabs = false, className }: { children: ReactNode; tabs?: boolean; className?: string }) {
  return (
    <div className={cn("no-scrollbar flex h-full flex-col gap-2.5 overflow-y-auto px-3.5 pt-1", tabs ? "pb-24" : "pb-5", className)}>
      {children}
    </div>
  );
}

function Header({ title, leading, trailing }: { title: string; leading?: ReactNode; trailing?: ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      {leading}
      <p className="min-w-0 flex-1 truncate font-display text-[22px] font-bold tracking-[-0.02em] text-ink">{title}</p>
      {trailing ? <div className="flex gap-1.5">{trailing}</div> : null}
    </div>
  );
}

function IconDot({ icon: Icon, label, onClick, dot }: { icon: LucideIcon; label: string; onClick?: () => void; dot?: boolean }) {
  const cls = "relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-card text-ink-muted";
  const inner = (
    <>
      <Icon size={14} aria-hidden="true" />
      {dot ? <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-accent" /> : null}
    </>
  );
  return onClick ? (
    <button type="button" aria-label={label} onClick={onClick} className={cn(cls, "cursor-pointer hover:text-ink")}>
      {inner}
    </button>
  ) : (
    <span aria-hidden="true" className={cls}>
      {inner}
    </span>
  );
}

function AppButton({
  children,
  onClick,
  variant = "primary",
  className,
  disabled = false,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "outline" | "ghost";
  className?: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "flex min-h-9 cursor-pointer items-center justify-center gap-1.5 rounded-full px-5 text-[12px] font-medium transition-transform active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-50",
        variant === "primary" && "app-primary",
        variant === "outline" && "border border-accent-line text-ink hover:bg-accent-soft",
        variant === "ghost" && "text-ink hover:bg-white/[0.04]",
        className,
      )}
    >
      {children}
    </button>
  );
}

function Shutter({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex h-[68px] w-[68px] cursor-pointer items-center justify-center rounded-full border border-accent/30 bg-accent/15 shadow-[0_6px_18px_rgba(16,185,129,0.2)] transition-transform active:scale-95"
    >
      <span className="flex h-[52px] w-[52px] items-center justify-center rounded-full border-[3px] border-white/95 bg-gradient-to-br from-[#10b981] to-[#34d399] text-canvas">
        <ReceiptText size={20} aria-hidden="true" />
      </span>
    </button>
  );
}

function TabBar({ active, go }: { active: ScreenId; go: Nav }) {
  const tab = (id: ScreenId, label: string, Icon: LucideIcon, badge?: number) => {
    const on = active === id;
    return (
      <button
        type="button"
        onClick={() => go(id)}
        aria-current={on ? "page" : undefined}
        className={cn("flex flex-1 cursor-pointer flex-col items-center gap-0.5", on ? "text-accent" : "text-ink-faint hover:text-ink-muted")}
      >
        <span className="relative">
          <Icon size={17} strokeWidth={on ? 2.35 : 1.9} aria-hidden="true" />
          {badge ? (
            <span className="absolute -right-2 -top-1.5">
              <CountBadge count={badge} />
            </span>
          ) : null}
        </span>
        <span className={cn("text-[8.5px]", on && "font-bold")}>{label}</span>
        <span className={cn("h-1 w-1 rounded-full", on ? "bg-accent" : "bg-transparent")} />
      </button>
    );
  };

  return (
    <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-canvas via-canvas/90 to-transparent px-2.5 pb-2.5 pt-6">
      <div className="relative flex items-end justify-between rounded-[22px] border border-accent/15 bg-[rgba(26,26,29,0.94)] px-1.5 pb-1.5 pt-2.5">
        <div className="flex flex-1">
          {tab("home", "Home", House)}
          {tab("items", "Items", ReceiptText, 1)}
        </div>
        <div className="w-[72px]" />
        <div className="flex flex-1">
          {tab("activity", "Activity", Activity, 2)}
          {tab("account", "Account", UserCircle)}
        </div>
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2">
          <Shutter label="Open scan" onClick={() => go("scan")} />
        </div>
      </div>
    </div>
  );
}

function Sheet({ title, hint, onClose, children }: { title: string; hint?: string; onClose: () => void; children: ReactNode }) {
  return (
    <div className="fade-in absolute inset-x-0 -top-9 bottom-0 z-30 flex flex-col justify-end bg-black/50">
      <button type="button" aria-label="Dismiss" className="absolute inset-0 cursor-default" onClick={onClose} tabIndex={-1} />
      <div className="relative flex flex-col gap-2.5 rounded-t-3xl border-t border-line bg-card px-3.5 pb-6 pt-2">
        <span className="mx-auto h-1 w-10 rounded-full bg-line-strong" />
        <div className="flex items-center justify-between gap-2">
          <p className="font-display text-base font-bold text-ink">{title}</p>
          <button type="button" aria-label="Close" onClick={onClose} className="cursor-pointer text-ink-muted hover:text-ink">
            <X size={15} />
          </button>
        </div>
        {hint ? <p className="-mt-1.5 text-[11px] text-ink-soft">{hint}</p> : null}
        {children}
      </div>
    </div>
  );
}

function HomeScreen({ go, onPay, onOwed }: { go: Nav; onPay: () => void; onOwed: () => void }) {
  const [open, setOpen] = useState(false);
  const rows = [
    { label: "You owe", hint: "Owed by you", value: money(TO_PAY.total), tone: "text-negative", action: onPay },
    { label: "You're owed", hint: "Owed to you", value: money(OWED), tone: "text-positive", action: onOwed },
    { label: "Needs you", hint: "Confirmations and open items", value: "2", tone: "text-pending", action: () => go("activity") },
  ];

  return (
    <div className="relative flex h-full flex-col px-3.5 pb-24 pt-1">
      <div className="atmosphere left-1/2 top-16 -ml-40 h-80 w-80" />
      <p className="relative text-center font-display text-lg font-bold tracking-[-0.02em] text-accent">FareShare</p>
      <div className="relative flex flex-1 flex-col items-center justify-center gap-4 text-center">
        <p className="text-[12px] text-ink-muted">Hi, Maya</p>
        <button type="button" onClick={() => setOpen(true)} className="flex cursor-pointer flex-col items-center gap-1.5 rounded-2xl px-3 py-1">
          <span className="font-display text-[42px] font-bold leading-none tracking-[-0.03em] text-negative">{money(TO_PAY.total)}</span>
          <span className="text-[13px] font-medium text-ink">You owe friends</span>
          <span className="text-[12px] font-bold text-positive">You&apos;re owed {money(OWED)}</span>
          <span className="text-[10px] text-ink-muted">2 items still need you</span>
        </button>
        <div className="mt-1 flex flex-col items-center gap-2.5">
          <AppButton onClick={onPay}>Settle up</AppButton>
          <button type="button" onClick={() => go("scan")} className="cursor-pointer text-[10px] font-semibold text-ink-muted hover:text-ink">
            Scan a receipt
          </button>
        </div>
      </div>
      {open ? (
        <Sheet title="Your standing" hint="A quick look at what's open." onClose={() => setOpen(false)}>
          {rows.map((row) => (
            <button key={row.label} type="button" onClick={row.action} className="cursor-pointer text-left">
              <WorkRow
                compact
                title={row.label}
                subtitle={row.hint}
                amount={row.value}
                amountClassName={row.tone}
                trailing={<ChevronRight size={13} className="text-ink-muted" />}
              />
            </button>
          ))}
        </Sheet>
      ) : null}
    </div>
  );
}

function ScanScreen({ go }: { go: Nav }) {
  return (
    <div className="relative h-full overflow-hidden bg-[#17181a]">
      <div aria-hidden="true" className="absolute left-1/2 top-[44%] w-44 -translate-x-1/2 -translate-y-1/2 rotate-[-3deg] rounded-sm bg-zinc-100 px-3 py-5 font-mono text-[8px] leading-[2] text-zinc-700 shadow-xl">
        <p className="text-center font-bold">CEDAR TABLE KITCHEN</p>
        <p className="text-center">Sample receipt</p>
        <div className="my-1.5 border-t border-dashed border-zinc-400" />
        {RECEIPT.items.map((item) => (
          <p key={item.id} className="flex justify-between">
            <span>{item.name}</span>
            <span>{item.base.toFixed(2)}</span>
          </p>
        ))}
        <div className="my-1.5 border-t border-dashed border-zinc-400" />
        <p className="flex justify-between">
          <span>HST</span>
          <span>{(RECEIPT_TOTAL - 48).toFixed(2)}</span>
        </p>
        <p className="flex justify-between font-bold">
          <span>TOTAL</span>
          <span>{RECEIPT_TOTAL.toFixed(2)}</span>
        </p>
      </div>

      <div className="absolute inset-x-3.5 top-1 flex items-center justify-between">
        <button type="button" aria-label="Close scan mode" onClick={() => go("home")} className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-slate-900/45 text-white">
          <X size={16} />
        </button>
        <p className="font-display text-[13px] font-bold text-white">Scan Receipt</p>
        <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-slate-900/45 text-white">
          <Zap size={15} />
        </span>
      </div>

      <div aria-hidden="true" className="absolute inset-x-[12%] bottom-[28%] top-[17%]">
        <span className="absolute left-0 top-0 h-8 w-8 rounded-tl-xl border-l-2 border-t-2 border-white/90" />
        <span className="absolute right-0 top-0 h-8 w-8 rounded-tr-xl border-r-2 border-t-2 border-white/90" />
        <span className="absolute bottom-0 left-0 h-8 w-8 rounded-bl-xl border-b-2 border-l-2 border-white/90" />
        <span className="absolute bottom-0 right-0 h-8 w-8 rounded-br-xl border-b-2 border-r-2 border-white/90" />
      </div>

      <p className="absolute bottom-[118px] left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-slate-900/75 px-3 py-1.5 text-[10px] text-white">
        <Keyboard size={11} aria-hidden="true" /> Long press for manual entry
      </p>

      <div className="absolute inset-x-2.5 bottom-3 flex items-center justify-around rounded-[26px] border border-white/10 bg-slate-900/75 px-3 py-3">
        <span className="flex flex-col items-center gap-1 text-[9px] text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/10">
            <ImageUp size={15} aria-hidden="true" />
          </span>
          Upload
        </span>
        <Shutter label="Capture receipt" onClick={() => go("review")} />
        <span className="flex flex-col items-center gap-1 text-[9px] text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/10">
            <Keyboard size={15} aria-hidden="true" />
          </span>
          Manual
        </span>
      </div>
    </div>
  );
}

function ReviewScreen({ go }: { go: Nav }) {
  const [selected, setSelected] = useState<string[]>(RECEIPT.items.map((item) => item.id));
  const [assist, setAssist] = useState(false);
  const total = round(RECEIPT.items.filter((item) => selected.includes(item.id)).reduce((sum, item) => sum + withTax(item.base), 0));
  const excluded = RECEIPT.items.length - selected.length;
  const suggestions = [
    ...(excluded ? [{ title: "Excluded from save", body: `${excluded} detected item${excluded === 1 ? "" : "s"} will be removed from this receipt.`, tone: "bg-pending" }] : []),
    ...(Math.abs(total - RECEIPT_TOTAL) > 1
      ? [{ title: "Total mismatch", body: `Selected: ${money(total)} · Receipt: ${money(RECEIPT_TOTAL)}. Check tax or missing items.`, tone: "bg-negative" }]
      : []),
  ];
  if (!suggestions.length) suggestions.push({ title: "Ready to save", body: "Review items, then save.", tone: "bg-positive" });
  const all = excluded === 0;

  return (
    <ScreenBody>
      <Header title="Review receipt" trailing={<IconDot icon={X} label="Close review" onClick={() => go("home")} />} />
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-display text-[17px] font-bold leading-tight text-ink">{RECEIPT.merchant}</p>
          <p className="text-[10px] text-ink-muted">{RECEIPT.date}</p>
          <p className="text-[10px] font-semibold text-accent">Edit details</p>
        </div>
        <div className="text-right">
          <p className="text-[9px] uppercase tracking-wider text-ink-muted">Total</p>
          <p className="font-display text-[17px] font-bold text-ink">{money(total)}</p>
          {Math.abs(total - RECEIPT_TOTAL) > 1 ? <p className="text-[9px] text-pending">Receipt {money(RECEIPT_TOTAL)}</p> : null}
        </div>
      </div>

      <div className="shrink-0 overflow-hidden rounded-[16px] border border-accent-line bg-accent-soft">
        <button type="button" aria-expanded={assist} onClick={() => setAssist((v) => !v)} className="flex w-full cursor-pointer items-center gap-1.5 px-2.5 py-2 text-[11px] font-semibold text-ink">
          <Sparkles size={12} className="text-accent" aria-hidden="true" />
          <span className="flex-1 text-left">{suggestions.length === 1 ? "1 thing to check" : `${suggestions.length} things to check`}</span>
          {assist ? <ChevronUp size={13} className="text-ink-muted" /> : <ChevronDown size={13} className="text-ink-muted" />}
        </button>
        {assist ? (
          <div className="flex flex-col gap-1.5 px-2.5 pb-2.5">
            {suggestions.map((s) => (
              <div key={s.title} className="flex gap-1.5">
                <span className={cn("mt-1 h-1.5 w-1.5 shrink-0 rounded-full", s.tone)} />
                <div>
                  <p className="text-[10px] font-bold text-ink">{s.title}</p>
                  <p className="text-[9.5px] text-ink-soft">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>

      <div className="flex items-center justify-between">
        <p className="text-[10px] font-bold uppercase tracking-wider text-ink-soft">Items</p>
        <p className="text-[9px] text-ink-muted">Tap select · Long-press edit</p>
      </div>
      <div className="flex flex-wrap gap-1">
        <button
          type="button"
          onClick={() => setSelected(all ? [] : RECEIPT.items.map((item) => item.id))}
          className={cn("cursor-pointer rounded-full border px-2 py-0.5 text-[9px] font-bold", all ? "border-accent-line bg-accent-soft text-accent" : "border-line bg-card text-ink-muted")}
        >
          {all ? "Clear" : "Select all"}
        </button>
        <span className="rounded-full border border-line bg-card px-2 py-0.5 text-[9px] font-bold text-ink-muted">Remove tax (0)</span>
        <span className="rounded-full border border-line bg-card px-2 py-0.5 text-[9px] font-bold text-ink-muted">Apply tax (0)</span>
      </div>

      <div className="flex flex-col gap-1.5">
        {RECEIPT.items.map((item) => {
          const on = selected.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={on}
              onClick={() => setSelected((cur) => (on ? cur.filter((id) => id !== item.id) : [...cur, item.id]))}
              className={cn("flex cursor-pointer items-center gap-2 rounded-[16px] border px-2.5 py-2 text-left", on ? "border-accent-line bg-accent-soft" : "border-line bg-card")}
            >
              <SelectMark on={on} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[11px] font-bold text-ink">{item.name}</span>
                <span className="block truncate text-[8.5px] text-ink-soft">Restaurants · {on ? "Will save" : "Excluded"} · Tax incl.</span>
              </span>
              <span className="flex flex-col items-end gap-0.5">
                <span className="text-[11px] font-bold text-ink">{money(withTax(item.base))}</span>
                <span className="rounded-full border border-line bg-white/[0.04] px-1.5 text-[8px] text-ink-muted">Tax</span>
              </span>
            </button>
          );
        })}
      </div>
      <p className="rounded-[16px] border border-dashed border-line-strong py-2 text-center text-[10px] font-semibold text-accent">Add missing item</p>
      <p className="text-center text-[10px] text-ink-muted">
        {selected.length} of {RECEIPT.items.length} selected · {money(total)}
      </p>
      <div className="flex gap-2">
        <AppButton variant="ghost" className="flex-1" onClick={() => go("home")}>Discard</AppButton>
        <AppButton className="flex-[1.5]" disabled={!selected.length} onClick={() => go("items")}>
          Save · {selected.length}
        </AppButton>
      </div>
    </ScreenBody>
  );
}

function ItemsScreen({
  go,
  view,
  setView,
  assigning,
}: {
  go: Nav;
  view: "mine" | "pay";
  setView: (view: "mine" | "pay") => void;
  assigning: boolean;
}) {
  const [expanded, setExpanded] = useState(true);
  const [picked, setPicked] = useState<string[]>(["appetizer"]);
  const [people, setPeople] = useState<string[]>(["You", "Alex"]);
  const [owners, setOwners] = useState<Record<string, string[]>>({
    appetizer: [],
    pasta: ["Alex"],
    salad: ["Sam"],
    water: [],
  });
  const unassigned = RECEIPT.items.filter((item) => !owners[item.id].length).length;

  const finish = () => {
    setOwners((cur) => {
      const next = { ...cur };
      for (const id of picked) next[id] = people;
      return next;
    });
    go("items");
  };

  return (
    <div className="relative h-full">
      <ScreenBody tabs className={assigning ? "pb-64" : undefined}>
        <Header
          title="Items"
          trailing={
            <>
              <IconDot icon={Search} label="Search" />
              <IconDot icon={SlidersHorizontal} label="Filters" />
              <IconDot icon={ArrowUpDown} label="Sort" />
            </>
          }
        />
        <Segment
          compact
          label="Items view"
          value={view}
          onChange={(next) => {
            setView(next);
            if (assigning) go("items");
          }}
          options={[
            { id: "mine", label: "Mine", icon: ReceiptText },
            { id: "pay", label: "To pay", icon: Wallet, badge: 1 },
          ]}
        />

        {view === "mine" ? (
          <>
            {unassigned ? (
              <button
                type="button"
                onClick={() => {
                  const next = RECEIPT.items.find((item) => !owners[item.id].length);
                  if (next) setPicked([next.id]);
                  setPeople(["You", "Alex"]);
                  go("assign");
                }}
                className="flex cursor-pointer items-center justify-between rounded-[16px] border border-pending-line bg-pending-soft px-2.5 py-1.5 text-[11px] font-bold text-pending">
                {unassigned === 1 ? "1 item to assign" : `${unassigned} items to assign`}
                <ChevronRight size={13} />
              </button>
            ) : null}
            <div className="app-card flex flex-col gap-2 p-2.5">
              <button type="button" aria-expanded={expanded} onClick={() => setExpanded((v) => !v)} className="flex cursor-pointer items-center gap-2 text-left">
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-display text-[13px] font-bold text-ink">{RECEIPT.merchant}</span>
                  <span className="block text-[9.5px] font-semibold text-ink-soft">{RECEIPT.short} · {RECEIPT.items.length}</span>
                </span>
                <span className="text-[12px] font-bold text-ink">{money(RECEIPT_TOTAL)}</span>
                {expanded ? <ChevronUp size={13} className="text-ink-muted" /> : <ChevronDown size={13} className="text-ink-muted" />}
              </button>
              {expanded || assigning ? (
                <div className="flex flex-col gap-1.5 border-t border-line pt-2">
                  {RECEIPT.items.map((item) => {
                    const on = picked.includes(item.id);
                    const who = owners[item.id];
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={assigning ? on : undefined}
                        onClick={() => {
                          if (assigning) setPicked((cur) => (on ? cur.filter((id) => id !== item.id) : [...cur, item.id]));
                          else {
                            setPicked([item.id]);
                            setPeople(who.length ? who : ["You"]);
                            go("assign");
                          }
                        }}
                        className={cn(
                          "flex cursor-pointer items-start gap-2 rounded-[14px] border p-2 text-left",
                          assigning && on ? "border-accent-line bg-accent-soft" : "border-line bg-card",
                          assigning && !on && "opacity-55",
                        )}
                      >
                        {assigning ? <SelectMark on={on} /> : null}
                        <span className="min-w-0 flex-1">
                          <span className="flex justify-between gap-2 text-[11px]">
                            <span className="truncate font-semibold text-ink">{item.name}</span>
                            <span className="font-bold text-ink">{money(withTax(item.base))}</span>
                          </span>
                          {!assigning ? (
                            <span className="mt-1 flex items-center gap-1">
                              {who.length ? (
                                who.filter((person) => person !== "You").map((person, i) => (
                                  <span key={person} className={i ? "-ml-2" : ""}>
                                    <Avatar name={person} size={18} ring="#f97316" />
                                  </span>
                                ))
                              ) : (
                                <>
                                  <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full border border-dashed border-accent/50 text-accent">
                                    <Plus size={10} />
                                  </span>
                                  <span className="text-[9.5px] font-bold text-pending">Unassigned</span>
                                </>
                              )}
                            </span>
                          ) : null}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : null}
            </div>
          </>
        ) : (
          <>
            <p className="flex items-center justify-between rounded-[16px] border border-pending-line bg-pending-soft px-2.5 py-1.5 text-[11px] font-bold text-pending">
              1 receipt to pay <Wallet size={13} aria-hidden="true" />
            </p>
            <div className="app-card flex flex-col gap-2 p-2.5">
              <div className="flex items-center gap-2">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-[13px] font-bold text-ink">{TO_PAY.merchant}</p>
                  <p className="text-[9.5px] font-semibold text-ink-soft">Dec 16 · 2</p>
                </div>
                <p className="text-[12px] font-bold text-ink">{money(TO_PAY.total)}</p>
                <ChevronUp size={13} className="text-ink-muted" aria-hidden="true" />
              </div>
              <button type="button" onClick={() => go("pay")} className="flex min-h-9 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-accent text-[12px] font-bold text-canvas">
                <Wallet size={13} aria-hidden="true" /> Pay {money(TO_PAY.total)}
              </button>
              <div className="flex flex-col gap-1.5 border-t border-line pt-2">
                {[
                  ["Coffee beans", 12.99],
                  ["Sourdough loaf", 5.41],
                ].map(([name, price]) => (
                  <div key={name} className="rounded-[14px] border border-line p-2">
                    <p className="flex justify-between text-[11px] text-ink">
                      <span className="font-semibold">{name}</span>
                      <span className="font-bold">{money(price as number)}</span>
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-[9.5px] text-ink-soft">
                      <Avatar name={TO_PAY.from} size={16} /> From {TO_PAY.from}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </ScreenBody>

      {assigning && view === "mine" ? (
        <div className="fade-in absolute inset-x-0 bottom-0 z-[5] flex flex-col gap-2 rounded-t-3xl border-t border-line bg-card px-3.5 pb-24 pt-3">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold text-ink">
              {picked.length} item{picked.length === 1 ? "" : "s"} selected
            </p>
            <button type="button" aria-label="Close assignment" onClick={() => go("items")} className="cursor-pointer text-ink-muted">
              <X size={14} />
            </button>
          </div>
          <div className="flex gap-2">
            {PEOPLE.map((person) => {
              const on = people.includes(person);
              return (
                <button
                  key={person}
                  type="button"
                  aria-label={person}
                  aria-pressed={on}
                  onClick={() => setPeople((cur) => (on ? cur.filter((p) => p !== person) : [...cur, person]))}
                  className="relative cursor-pointer"
                >
                  <Avatar name={person} size={38} ring={on ? "#f97316" : "#a1a1aa"} />
                  {on ? (
                    <span className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-accent text-canvas">
                      <Check size={9} strokeWidth={3} />
                    </span>
                  ) : null}
                </button>
              );
            })}
            <button type="button" aria-label="Add friend" onClick={() => go("friends")} className="flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-full border border-dashed border-accent/50 text-accent">
              <Plus size={16} />
            </button>
          </div>
          <div className="flex gap-2">
            <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-negative">
              <Trash2 size={14} />
            </span>
            <AppButton className="flex-1" disabled={!picked.length || !people.length} onClick={finish}>Done</AppButton>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function PayScreen({ go }: { go: Nav }) {
  const [copied, setCopied] = useState<string | null>(null);
  const field = (key: string, label: string, value: string, big = false) => (
    <div className="rounded-[16px] border border-line bg-canvas/40 p-2.5">
      <div className="flex items-center justify-between">
        <p className="text-[9px] font-semibold uppercase tracking-wider text-ink-muted">{label}</p>
        <button type="button" onClick={() => setCopied(key)} className="flex cursor-pointer items-center gap-1 text-[10px] font-semibold text-accent">
          {copied === key ? <Check size={11} /> : <Copy size={11} />}
          {copied === key ? "Copied" : "Copy"}
        </button>
      </div>
      <p className={cn("mt-0.5 text-ink", big ? "font-display text-xl font-bold" : "text-[12px] font-semibold")}>{value}</p>
    </div>
  );

  return (
    <div className="flex h-full flex-col justify-end">
      <div className="no-scrollbar flex max-h-full flex-col gap-2.5 overflow-y-auto rounded-t-3xl border-t border-line bg-card px-3.5 pb-5 pt-2">
        <span className="mx-auto h-1 w-10 shrink-0 rounded-full bg-line-strong" />
        <div className="flex items-start justify-between gap-2">
          <p className="font-display text-[15px] font-bold leading-tight text-ink">Interac e-Transfer Instructions</p>
          <button type="button" aria-label="Close" onClick={() => go("items")} className="cursor-pointer text-ink-muted">
            <X size={15} />
          </button>
        </div>
        <div className="rounded-[16px] border border-accent-line bg-accent-soft p-2.5">
          <p className="text-[11px] font-bold text-ink">You send the Interac</p>
          <p className="text-[10px] text-ink-soft">Copy details, pay in your bank, then tap I&apos;ve Paid.</p>
        </div>
        <div className="rounded-[16px] border border-line bg-canvas/40 p-2.5">
          <p className="text-[9px] font-semibold uppercase tracking-wider text-ink-muted">Send to</p>
          <p className="text-[12px] font-semibold text-ink">{TO_PAY.from}</p>
          <p className="text-[9.5px] text-ink-muted">{TO_PAY.merchant}</p>
        </div>
        {field("email", "Interac email", "jordan@example.com")}
        {field("amount", "Amount", money(TO_PAY.total), true)}
        <div>
          <p className="text-[9px] font-medium uppercase tracking-wider text-ink-faint">Note (optional)</p>
          <p className="mt-1 min-h-12 rounded-[16px] border border-line bg-canvas/40 px-2.5 py-2 text-[10px] text-ink-faint">Add context for the bill owner</p>
        </div>
        <p className="text-[9.5px] text-ink-muted">Bank open ≠ paid. Tap I&apos;ve Paid; {TO_PAY.from} confirms.</p>
        <AppButton variant="outline" onClick={() => setCopied("bank")}>
          {copied === "bank" ? "Opens your bank app" : "Open Your Banking App"}
        </AppButton>
        <AppButton onClick={() => go("activity")}>I&apos;ve Paid</AppButton>
      </div>
    </div>
  );
}

function ActivityScreen({ paid = false }: { paid?: boolean }) {
  const [view, setView] = useState<"needs" | "history">(paid ? "history" : "needs");
  const [status, setStatus] = useState<"open" | "Settled" | "Denied">("open");
  const [review, setReview] = useState(true);
  const needs = (status === "open" ? 1 : 0) + (review ? 1 : 0);
  const history = [
    ...(paid ? [{ name: TO_PAY.from, incoming: false, merchant: TO_PAY.merchant, when: "now", status: "Pending", amount: TO_PAY.total }] : []),
    ...(status !== "open" ? [{ name: "Alex", incoming: true, merchant: RECEIPT.merchant, when: "now", status, amount: withTax(18) }] : []),
    { name: "Sam", incoming: false, merchant: "Corner Market", when: "2d ago", status: "Settled", amount: 9.6 },
    { name: "Jordan", incoming: true, merchant: "Parking", when: "1w ago", status: "Settled", amount: 6 },
  ];

  return (
    <ScreenBody tabs>
      <Header title="Activity" trailing={<IconDot icon={Bell} label="Notifications" dot />} />
      <Segment
        compact
        label="Activity view"
        value={view}
        onChange={setView}
        options={[
          { id: "needs", label: "Needs you", icon: Inbox, badge: needs || undefined },
          { id: "history", label: "History", icon: History },
        ]}
      />
      {view === "needs" && review ? (
        <HubSection compact title="Reviews">
          <WorkRow
            compact
            title="Sam flagged an item"
            subtitle="Seasonal salad · Cedar Table Kitchen"
            trailing={
              <button type="button" onClick={() => setReview(false)} className="shrink-0 cursor-pointer text-[10px] font-bold text-ink-muted hover:text-ink">
                Mark read
              </button>
            }
          />
        </HubSection>
      ) : null}
      {view === "needs" ? (
        status === "open" ? (
          <HubSection compact title="Confirm payments">
            <WorkRow
              compact
              leading={<Avatar name="Alex" />}
              title="Alex marked paid"
              subtitle={`${RECEIPT.merchant} · 5m ago`}
              amount={money(withTax(18))}
              amountClassName="text-positive"
            />
            <div className="flex gap-1.5">
              <button type="button" onClick={() => setStatus("Denied")} className="min-h-8 flex-1 cursor-pointer rounded-full border border-line text-[11px] font-bold text-ink-muted">
                Deny
              </button>
              <button type="button" onClick={() => setStatus("Settled")} className="min-h-8 flex-1 cursor-pointer rounded-full bg-accent text-[11px] font-bold text-canvas">
                Confirm
              </button>
            </div>
          </HubSection>
        ) : review ? null : (
          <div className="py-8 text-center">
            <p className="font-display text-lg font-bold text-ink">You&apos;re clear</p>
            <p className="text-[11px] text-ink-soft">Nothing to confirm.</p>
          </div>
        )
      ) : (
        <div className="flex flex-col gap-1.5">
          {history.map((row) => (
            <WorkRow
              key={row.merchant}
              compact
              leading={
                <span className={cn("flex h-7 w-7 items-center justify-center rounded-full", row.incoming ? "bg-accent-soft text-positive" : "bg-white/[0.05] text-ink-muted")}>
                  {row.incoming ? <ArrowDownLeft size={13} /> : <ArrowUpRight size={13} />}
                </span>
              }
              title={`${row.incoming ? "From" : "To"} ${row.name}`}
              subtitle={`${row.merchant} · ${row.when} · ${row.status}`}
              amount={`${row.incoming ? "+" : "−"}${money(row.amount)}`}
              amountClassName={row.incoming ? "text-positive" : "text-ink"}
            />
          ))}
        </div>
      )}
    </ScreenBody>
  );
}

function AccountScreen({ go }: { go: Nav }) {
  const chevron = <ChevronRight size={13} className="shrink-0 text-ink-muted" aria-hidden="true" />;
  return (
    <ScreenBody tabs>
      <Header title="Account" />
      <div className="flex items-center gap-2.5">
        <Avatar name="Maya Chen" size={48} />
        <div className="min-w-0 flex-1">
          <p className="font-display text-[15px] font-bold text-ink">Maya Chen</p>
          <p className="text-[10px] text-ink-muted">@maya</p>
        </div>
        <span className="rounded-full border border-line bg-card px-2 py-1 text-[9px] font-semibold text-ink-muted">Edit profile</span>
      </div>
      <HubSection compact title="Preferences">
        <WorkRow compact leading={<RowMark compact icon={Mail} />} title="Interac email" subtitle="maya@example.com" trailing={chevron} />
        <WorkRow compact leading={<RowMark compact icon={Bell} />} title="Notifications" subtitle="Payments, assignments, friends" trailing={chevron} />
      </HubSection>
      <HubSection compact title="Privacy & security">
        <WorkRow compact leading={<RowMark compact icon={Lock} />} title="Secure Login" subtitle="Enabled — authenticator required." trailing={chevron} />
        <WorkRow compact leading={<RowMark compact icon={ShieldCheck} />} title="Sessions" subtitle="Devices signed into your account" trailing={chevron} />
      </HubSection>
      <HubSection compact title="People">
        <button type="button" onClick={() => go("friends")} className="cursor-pointer text-left">
          <WorkRow compact leading={<RowMark compact icon={Users} />} title="Friends" subtitle="3 friends · 1 pending" trailing={chevron} />
        </button>
        <button type="button" onClick={() => go("friends")} className="cursor-pointer text-left">
          <WorkRow compact leading={<RowMark compact icon={Users} />} title="Invite a friend" subtitle="Make splitting easier together" trailing={chevron} />
        </button>
      </HubSection>
    </ScreenBody>
  );
}

function FriendsScreen({ go }: { go: Nav }) {
  const [tab, setTab] = useState<"friends" | "requests" | "add">("friends");
  const [request, setRequest] = useState<"open" | "accepted" | "declined">("open");
  const friends = ["Alex", "Sam", "Jordan", ...(request === "accepted" ? ["Riley"] : [])];
  const row = (name: string, trailing?: ReactNode) => (
    <WorkRow key={name} compact leading={<Avatar name={name} />} title={name} subtitle={`@${name.toLowerCase()}`} trailing={trailing} />
  );
  const pill = (label: string, onClick: () => void, active = false) => (
    <button type="button" onClick={onClick} className={cn("cursor-pointer rounded-full border px-2 py-0.5 text-[9px] font-bold", active ? "border-accent-line bg-accent-soft text-accent" : "border-line text-ink-muted")}>
      {label}
    </button>
  );

  return (
    <ScreenBody>
      <Header title="Friends" leading={<IconDot icon={ArrowLeft} label="Back" onClick={() => go("account")} />} />
      <Segment
        compact
        label="Friends view"
        value={tab}
        onChange={setTab}
        options={[
          { id: "friends", label: "Friends", icon: Users },
          { id: "requests", label: "Requests", icon: UserPlus },
          { id: "add", label: "Add", icon: Search },
        ]}
      />
      <p className="rounded-[16px] border border-line bg-card px-3 py-2 text-[11px] text-ink-faint">
        {tab === "add" ? "Search by username…" : "Search your friends…"}
      </p>
      {tab === "friends" ? <HubSection compact title={`Friends (${friends.length})`}>{friends.map((name) => row(name))}</HubSection> : null}
      {tab === "requests" ? (
        request === "open" ? (
          <HubSection compact title="Incoming (1)">
            {row(
              "Riley",
              <span className="flex gap-1">
                {pill("Accept", () => setRequest("accepted"), true)}
                {pill("Decline", () => setRequest("declined"))}
              </span>,
            )}
          </HubSection>
        ) : (
          <div className="py-8 text-center">
            <p className="font-display text-lg font-bold text-ink">No pending requests</p>
            <p className="text-[11px] text-ink-soft">No pending requests.</p>
          </div>
        )
      ) : null}
      {tab === "add" ? (
        <>
          <div className="py-6 text-center">
            <p className="font-display text-lg font-bold text-ink">Find someone</p>
            <p className="text-[11px] text-ink-soft">Search for someone by username.</p>
          </div>
          <WorkRow compact leading={<RowMark compact icon={UserPlus} />} title="Invite a friend" subtitle="Share a link to FareShare" />
        </>
      ) : null}
    </ScreenBody>
  );
}

/** An interactive, sample-data recreation of the mobile app. */
export function AppSimulator({ screen, onNavigate }: { screen: ScreenId; onNavigate: Nav }) {
  const [itemsView, setItemsView] = useState<"mine" | "pay">("mine");
  const [paid, setPaid] = useState(false);
  const go: Nav = (next) => {
    if (next === "assign") setItemsView("mine");
    onNavigate(next);
  };
  const tabbed = screen === "home" || screen === "items" || screen === "assign" || screen === "activity" || screen === "account";

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div key={screen === "assign" ? "items" : screen} className={cn("absolute inset-0 pt-9", screen === "scan" && "bg-[#17181a]")}>
        {screen === "home" ? (
          <HomeScreen
            go={go}
            onPay={() => {
              setItemsView("pay");
              onNavigate("items");
            }}
            onOwed={() => {
              setItemsView("mine");
              onNavigate("items");
            }}
          />
        ) : null}
        {screen === "scan" ? <ScanScreen go={go} /> : null}
        {screen === "review" ? <ReviewScreen go={(next) => { if (next === "items") setItemsView("mine"); go(next); }} /> : null}
        {screen === "items" || screen === "assign" ? (
          <ItemsScreen go={go} view={screen === "assign" ? "mine" : itemsView} setView={setItemsView} assigning={screen === "assign"} />
        ) : null}
        {screen === "pay" ? (
          <PayScreen
            go={(next) => {
              if (next === "items") setItemsView("pay");
              if (next === "activity") setPaid(true);
              go(next);
            }}
          />
        ) : null}
        {screen === "activity" ? <ActivityScreen paid={paid} /> : null}
        {screen === "account" ? <AccountScreen go={go} /> : null}
        {screen === "friends" ? <FriendsScreen go={go} /> : null}
      </div>
      {tabbed ? (
        <TabBar
          active={screen === "assign" ? "items" : screen}
          go={(next) => {
            if (next === "items") setItemsView("mine");
            go(next);
          }}
        />
      ) : null}
    </div>
  );
}

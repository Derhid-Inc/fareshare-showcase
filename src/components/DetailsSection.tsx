import {
  Banknote,
  Download,
  Eye,
  Flag,
  History,
  Inbox,
  Lock,
  ReceiptText,
  ShieldCheck,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";
import { HubSection, RowMark, WorkRow } from "./app/Calm";
import { SafeLink } from "./ui/SafeLink";

const HUBS = [
  {
    title: "Items",
    rows: [
      { icon: ReceiptText, title: "Mine", subtitle: "Receipts you scanned or added, and who owes you." },
      { icon: Wallet, title: "To pay", subtitle: "Items friends assigned to you." },
      { icon: Flag, title: "Flag for review", subtitle: "Send a note back if an item looks wrong." },
    ],
  },
  {
    title: "Activity",
    rows: [
      { icon: Inbox, title: "Needs you", subtitle: "Confirm or deny payments friends mark as paid." },
      { icon: History, title: "History", subtitle: "Past payments, filtered by person, status, or date." },
      { icon: Banknote, title: "Interac e-Transfer", subtitle: "You pay from your bank. FareShare does not move money." },
    ],
  },
  {
    title: "People",
    rows: [
      { icon: Users, title: "Friends", subtitle: "Find people by username and accept requests." },
      { icon: UserPlus, title: "Invite a friend", subtitle: "Share a link to FareShare." },
      { icon: Eye, title: "Who can assign you bills", subtitle: "Friends, everyone, or nobody else." },
    ],
  },
  {
    title: "Privacy & security",
    rows: [
      { icon: Lock, title: "Secure Login", subtitle: "Add an authenticator or text code to sign-in." },
      { icon: ShieldCheck, title: "Sessions", subtitle: "See the devices signed into your account." },
      { icon: Download, title: "Download my data", subtitle: "Export a copy of your account." },
    ],
  },
];

export function DetailsSection() {
  return (
    <section id="features" className="border-t border-line py-16 md:py-24">
      <div className="site-shell">
        <p className="app-label">Inside the app</p>
        <h2 className="section-title mt-3">Everything in its place.</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {HUBS.map((hub) => (
            <HubSection key={hub.title} title={hub.title}>
              {hub.rows.map((row) => (
                <WorkRow key={row.title} leading={<RowMark icon={row.icon} />} title={row.title} subtitle={row.subtitle} />
              ))}
            </HubSection>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
          <SafeLink href="/security-privacy" className="text-accent hover:text-positive">
            Security &amp; privacy
          </SafeLink>
          <SafeLink href="/canada" className="text-accent hover:text-positive">
            Made for Canada
          </SafeLink>
          <SafeLink href="/faq" className="text-accent hover:text-positive">
            FAQ
          </SafeLink>
        </div>
      </div>
    </section>
  );
}

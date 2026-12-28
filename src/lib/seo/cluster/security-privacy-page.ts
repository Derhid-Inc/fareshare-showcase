import type { ClusterDocument } from "@/lib/seo/cluster-types";

export const SECURITY_PRIVACY_PAGE: ClusterDocument = {
  slug: "security-privacy",
  path: "/security-privacy",
  eyebrow: "Trust",
  title: "Security & privacy",
  description:
    "How FareShare handles your data on this website and in the app.",
  keywords: [
    "FareShare privacy",
    "FareShare security",
    "receipt data privacy",
    "bill splitting app privacy",
  ],
  definition:
    "Your receipts and balances are personal. FareShare gives you control over who can reach you and what happens to your data.",
  updatedAt: "2026-12-23",
  sections: [
    {
      id: "stance",
      title: "On this website",
      paragraphs: [
        "This site collects your waitlist email as described in our Privacy Policy. The mobile app has its own account controls and privacy policy.",
      ],
    },
    {
      id: "receipts",
      title: "Receipt scanning",
      paragraphs: [
        "Before your first scan, the app asks for permission to process receipt photos with Google Document AI and DeepSeek outside Canada. Photos are processed to read items and prices and are not kept as a photo library.",
        "Scans can be wrong, so review every item before you save it.",
      ],
    },
    {
      id: "app-controls",
      title: "Controls in the app",
      paragraphs: ["Find these under Account in the mobile app."],
      bullets: [
        "Choose who can assign you bills, find you in search, and see your name and photo",
        "Secure Login with an authenticator app or text message",
        "Sessions to see devices signed into your account",
        "Privacy-safe analytics, off unless you turn it on",
        "Privacy dashboard for consent history, processing counts, and retention",
        "Download my data and Delete account",
      ],
    },
    {
      id: "payments",
      title: "Settlement",
      paragraphs: [
        "FareShare is not a bank, credit union, or money services business and does not move money. You send an Interac e-Transfer from your bank, tap I've Paid, and the bill owner confirms. FareShare records that status and does not guarantee that anyone will receive funds.",
      ],
    },
    {
      id: "policies",
      title: "Full policies",
      paragraphs: ["The Privacy Policy, Terms of Service, and Disclaimers linked below are the binding documents for this website."],
    },
  ],
  relatedLinks: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
    { href: "/disclaimers", label: "Disclaimers" },
    { href: "/about", label: "About FareShare" },
  ],
  breadcrumb: [
    { name: "Home", path: "/" },
    { name: "Security & privacy", path: "/security-privacy" },
  ],
};

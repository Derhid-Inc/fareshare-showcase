import type { ClusterDocument } from "@/lib/seo/cluster-types";

export const FEATURE_PAGES: Record<string, ClusterDocument> = {
  "receipt-scanner": {
    slug: "receipt-scanner",
    path: "/features/receipt-scanner",
    eyebrow: "Feature",
    title: "Receipt scanner for fair bill splits",
    description:
      "FareShare’s receipt scanner captures line items from real receipts so you can review, assign shares, and settle — instead of typing every item by hand.",
    keywords: [
      "receipt scanner app",
      "scan receipt split bill",
      "OCR bill splitting",
      "FareShare receipt scanner",
    ],
    definition:
      "FareShare’s receipt scanner captures receipts with a camera, extracts line items for review, and feeds the itemized split workflow used to assign shares and settle.",
    updatedAt: "2026-12-23",
    sections: [
      {
        id: "what",
        title: "Three ways to add a bill",
        paragraphs: [
          "Tap the scan button to open Scan Receipt. Take a photo, upload one, or choose Manual to add an expense yourself.",
        ],
      },
      {
        id: "review",
        title: "Review before you save",
        paragraphs: [
          "Scans can be incomplete or wrong. Review receipt shows what was read and flags missing details, fees or discounts, and totals that don't match.",
        ],
        bullets: [
          "Edit the merchant and date",
          "Tap an item to include or exclude it",
          "Edit name, quantity, price, category, and notes",
          "Apply or remove tax on selected items",
          "Add a missing item",
        ],
      },
      {
        id: "website",
        title: "Website vs app",
        paragraphs: [
          "This website explains the product and hosts the waitlist. Live scanning belongs in the FareShare mobile app at launch. Marketing previews may use sample data.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does FareShare scan receipts on the website?",
        answer:
          "Live scanning belongs in the FareShare mobile app at launch. This website explains the product and hosts the waitlist; marketing previews may use sample data.",
      },
      {
        question: "What if the scan is wrong?",
        answer:
          "Review and edit extracted items before saving or assigning. Scan quality can vary — correcting the receipt is part of the intended workflow.",
      },
    ],
    relatedLinks: [
      { href: "/features/itemized-splits", label: "Itemized splits" },
      { href: "/how-it-works", label: "How it works" },
      { href: "/guides/split-grocery-receipt", label: "Split a grocery receipt" },
      { href: "/disclaimers", label: "Scanning disclaimers" },
    ],
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Receipt scanner", path: "/features/receipt-scanner" },
    ],
  },
  "itemized-splits": {
    slug: "itemized-splits",
    path: "/features/itemized-splits",
    eyebrow: "Feature",
    title: "Itemized bill splits, not just equal totals",
    description:
      "FareShare focuses on per-item assignment from receipts so people pay for what they shared — a clearer alternative to only splitting a total evenly.",
    keywords: [
      "itemized bill split",
      "split bill by item",
      "per item expense sharing",
      "FareShare itemized splits",
    ],
    definition:
      "Itemized splits in FareShare means assigning receipt line items to people (or sharing specific lines) so settlement reflects what each person actually owes.",
    updatedAt: "2026-12-23",
    sections: [
      {
        id: "why",
        title: "Equal totals hide the truth",
        paragraphs: [
          "Equal splits are simple and often wrong. Itemized splits take a few more seconds and prevent the quiet resentment that builds when someone always subsidizes the group.",
        ],
      },
      {
        id: "how",
        title: "How assignment works",
        paragraphs: [
          "Open a receipt in Items and tap an item to pick who shares it. Long-press a receipt to assign several items at once. Shared items split evenly.",
        ],
        bullets: [
          "Assign an item to one person or several",
          "Use Assign to all or Split evenly",
          "See which items are still unassigned",
          "Friends see their share in To pay",
          "An item is locked once someone has paid for it",
        ],
      },
      {
        id: "who",
        title: "Who it helps",
        paragraphs: [
          "Roommates, couples, friends at dinner, and trip groups all benefit when the bill matches reality. See our use-case pages for each scenario.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I still split equally in FareShare?",
        answer:
          "Yes. You can assign a line to everyone and split it evenly, or assign the whole receipt that way. FareShare’s focus is still itemized assignment when equal would be unfair — see our equal vs itemized guide.",
      },
    ],
    relatedLinks: [
      { href: "/guides/equal-vs-itemized-splits", label: "Equal vs itemized" },
      { href: "/for/roommates", label: "For roommates" },
      { href: "/for/friends-and-trips", label: "For friends & trips" },
      { href: "/features/household-sharing", label: "Household sharing" },
      { href: "/vs/splitwise", label: "FareShare vs Splitwise" },
    ],
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Itemized splits", path: "/features/itemized-splits" },
    ],
  },
  "household-sharing": {
    slug: "household-sharing",
    path: "/features/household-sharing",
    eyebrow: "Feature",
    title: "Household sharing for ongoing shared costs",
    description:
      "FareShare is built for households — roommates, couples, and families who invite the people they live with, assign shares, and settle over time.",
    keywords: [
      "household expense sharing",
      "shared household bills app",
      "family roommate expenses",
      "FareShare household",
    ],
    definition:
      "Household sharing in FareShare means inviting the people you live with into a household group, then assigning receipts and tracking settlement.",
    updatedAt: "2026-12-23",
    sections: [
      {
        id: "ongoing",
        title: "Households need ongoing context",
        paragraphs: [
          "One-off bill apps help at dinner. Households also need a place for recurring groceries, supplies, and shared runs — with the same people and the same expectations.",
        ],
      },
      {
        id: "features",
        title: "What household sharing provides",
        paragraphs: [
          "Invite the people you live with, assign who owes what, and settle without reconstructing last week’s store run.",
        ],
        bullets: [
          "Household members and invites",
          "Assign grocery and household receipts after you save them",
          "Itemized assignment for fairness",
          "Settlement history you can revisit",
        ],
      },
      {
        id: "launch",
        title: "Launch status",
        paragraphs: [
          "Household workflows are a primary FareShare focus. Plan details will be communicated before release to waitlist members.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is household sharing only for roommates?",
        answer:
          "No. Couples and families who share ongoing household costs are also primary audiences. Roommates are simply a common, high-friction example.",
      },
    ],
    relatedLinks: [
      { href: "/for/roommates", label: "For roommates" },
      { href: "/for/couples", label: "For couples" },
      { href: "/guides/roommate-expense-system", label: "Roommate expense system" },
      { href: "/guides/split-utilities-household", label: "Split utilities" },
      { href: "/about", label: "About FareShare" },
    ],
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Household sharing", path: "/features/household-sharing" },
    ],
  },
};

export function getFeaturePage(slug: string): ClusterDocument | undefined {
  return FEATURE_PAGES[slug];
}

export function listFeatureSlugs(): string[] {
  return Object.keys(FEATURE_PAGES);
}

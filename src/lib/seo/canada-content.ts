/** Original Canada-focused landing copy for /canada. All examples are fictional. */

export const CANADA_PAGE = {
  eyebrow: "Canada",
  title: "Built in Canada for shared bills.",
  description:
    "FareShare is made in Ontario. Totals are in CAD, and you settle with Interac e-Transfer from your own bank.",
} as const;

export const CANADA_IDENTITY_SIGNALS = [
  "Made in Canada",
  "Built in Ontario",
  "CAD totals",
  "Interac e-Transfer",
  "PIPEDA-aligned privacy",
] as const;

export const CANADA_SECTIONS = [
  {
    id: "tax",
    title: "Review tax on each item",
    paragraphs: [
      "On Review receipt, each item shows whether tax is included. You can apply or remove tax and compare the selected total with the receipt before you save.",
    ],
  },
  {
    id: "global",
    title: "Settle with Interac",
    paragraphs: [
      "Add your Interac email in Account. When a friend pays you, they copy your email and the amount, send the e-Transfer from their bank, and tap I've Paid. You confirm it in Activity.",
      "FareShare can open your banking app, but it does not move money.",
    ],
  },
  {
    id: "households",
    title: "For shared living across Canada",
    paragraphs: [
      "Roommates in Toronto splitting groceries, a couple in Vancouver sharing household runs, or friends in Montreal dividing dinner. The same scan, review, assign, and settle flow works for each.",
    ],
  },
  {
    id: "privacy",
    title: "Privacy aligned with PIPEDA",
    paragraphs: [
      "This website collects your waitlist email with PIPEDA principles in mind, and we do not sell waitlist contacts to advertisers. The app has its own privacy controls, including Secure Login, data export, and account deletion.",
    ],
  },
] as const;

export const CANADA_FICTIONAL_EXAMPLES = [
  {
    id: "grocery",
    title: "Fictional grocery receipt (with HST)",
    caption: "Illustrative only — not a real store or copyrighted layout.",
    lines: [
      "NORTHSIDE GROCERS",
      "123 Example Ave · Toronto, ON",
      "——————————————",
      "2% Milk .............. $4.99",
      "Sourdough Loaf ....... $5.49",
      "Avocados (3) ......... $3.99",
      "Coffee Beans ......... $12.99",
      "——————————————",
      "Subtotal ............. $27.46",
      "HST (13%) ............ $3.57",
      "TOTAL ................ $31.03 CAD",
    ],
  },
  {
    id: "restaurant",
    title: "Fictional restaurant bill (CAD)",
    caption: "Illustrative only — original fictional venue name.",
    lines: [
      "CEDAR TABLE KITCHEN",
      "Guest check · Table 4",
      "——————————————",
      "Shared appetizer ..... $14.00",
      "Pasta bowl ........... $18.50",
      "Seasonal salad ....... $13.00",
      "Sparkling water ...... $4.50",
      "——————————————",
      "Subtotal ............. $50.00",
      "HST (13%) ............ $6.50",
      "TOTAL ................ $56.50 CAD",
    ],
  },
  {
    id: "roommates",
    title: "Fictional Toronto roommate split",
    caption: "A generic shared-living story — no real addresses or brands.",
    lines: [
      "Four roommates · downtown Toronto",
      "One person paid the grocery run",
      "Items assigned per person",
      "Tax applied to each item",
      "Each share shown in CAD",
      "Settle with Interac, then confirm",
    ],
  },
] as const;

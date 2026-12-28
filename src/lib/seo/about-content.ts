import { BRAND_DEFINITION } from "@/lib/seo/site";

export const ABOUT_BOILERPLATE = BRAND_DEFINITION;

export const ABOUT_SECTIONS = [
  {
    id: "what",
    title: "Why FareShare",
    paragraphs: [
      "Shared costs shouldn't need a spreadsheet or a long group chat. FareShare turns a receipt into items you can assign, then keeps track of who has paid.",
    ],
  },
  {
    id: "canada",
    title: "Made in Canada",
    paragraphs: [
      "FareShare is built in Ontario for people in Canada. Totals are in CAD, and settling uses Interac e-Transfer from your own bank.",
    ],
  },
  {
    id: "who",
    title: "Who it's for",
    paragraphs: [
      "Roommates sharing groceries, couples splitting household runs, and friends dividing dinner or a trip.",
    ],
  },
  {
    id: "principles",
    title: "How we build it",
    paragraphs: [
      "Keep it calm and clear. Every item can be reviewed before it's saved, and every payment is confirmed by the person who received it.",
    ],
  },
  {
    id: "status",
    title: "Launch status",
    paragraphs: [
      "FareShare is pre-launch. Join the waitlist for updates. Signing up does not create an account or purchase a plan.",
    ],
  },
] as const;

export const ABOUT_PRESS_BOILERPLATE = `${BRAND_DEFINITION} FareShare is currently in pre-launch; learn more at https://fareshare.app/canada.`;

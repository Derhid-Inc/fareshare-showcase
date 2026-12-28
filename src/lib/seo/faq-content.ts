export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: "What is FareShare?",
    answer:
      "FareShare is a bill-splitting app. You scan a receipt, review the items, assign them to friends, and track who has paid.",
  },
  {
    question: "How does FareShare split bills?",
    answer:
      "Item by item. Assign each item to one person or share it across several. Shared items split evenly.",
  },
  {
    question: "Can FareShare scan receipts?",
    answer:
      "Yes. Capture a receipt with your camera, upload a photo, or add an expense manually. Scans can be wrong, so you review every item before saving. Scanning is in the mobile app at launch; this website is for information and the waitlist.",
  },
  {
    question: "How do I add friends?",
    answer:
      "Search for someone by username in Friends, or share an invite link. You can accept or decline requests and block people.",
  },
  {
    question: "What if an item assigned to me looks wrong?",
    answer:
      "Open it from To pay and choose Flag for review. Add a note, and the person who assigned it can check the item.",
  },
  {
    question: "Is FareShare good for roommates?",
    answer:
      "Yes. Add your roommates as friends, scan shared grocery and household receipts, and assign each item to the people who used it.",
  },
  {
    question: "Is FareShare a bank or payment company?",
    answer:
      "No. FareShare is not a bank, credit union, money services business, financial adviser, or payment card issuer, and it does not move money. You send an Interac e-Transfer from your own bank and tap I've Paid. The bill owner then confirms it. FareShare records that status and does not guarantee that anyone will receive funds.",
  },
  {
    question: "Has pricing been announced?",
    answer:
      "Not yet. Plan details will be shared before launch and may change before then.",
  },
  {
    question: "How is FareShare different from Splitwise?",
    answer:
      "Splitwise is widely used for tracking shared balances. FareShare starts from the receipt: scan it, assign each item, and settle with Interac.",
  },
  {
    question: "Does waitlist signup create an account?",
    answer:
      "No. Confirming your email only adds you to launch updates. It does not create an account, start a subscription, or charge you.",
  },
  {
    question: "Where is FareShare available?",
    answer:
      "FareShare is preparing for launch and is built for Canada first. Release timing will be shared with the waitlist.",
  },
  {
    question: "How do I contact FareShare?",
    answer: "Email support@fareshare.app.",
  },
] as const;

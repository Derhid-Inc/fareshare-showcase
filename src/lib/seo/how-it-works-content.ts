export const HOW_IT_WORKS_INTRO =
  "Scan a receipt, review the items, assign them to friends, and settle with Interac e-Transfer.";

export const HOW_IT_WORKS_STEPS = [
  {
    id: "scan",
    title: "1. Scan",
    summary: "Camera, upload, or manual entry",
    body: "Tap the scan button in the middle of the tab bar. Capture the receipt, or upload a photo. Long-press scan to add an expense manually.",
    points: [
      "Camera capture with flash",
      "Upload a receipt image",
      "Add expense with a name, price, date, and category",
    ],
  },
  {
    id: "review",
    title: "2. Review",
    summary: "Check before you save",
    body: "Review receipt lists what was read. Scans can be wrong, so check each item before saving it to Items.",
    points: [
      "Tap to include or exclude an item",
      "Edit name, quantity, price, and category",
      "Apply or remove tax, and add missing items",
    ],
  },
  {
    id: "assign",
    title: "3. Assign",
    summary: "One person or shared",
    body: "Open a receipt in Items, tap an item, and pick who shares it. Shared items split evenly. Add friends by username from Account.",
    points: [
      "Assign several items at once",
      "Assign to all or split evenly",
      "Friends can flag an item for review",
    ],
  },
  {
    id: "settle",
    title: "4. Settle",
    summary: "Interac e-Transfer from your bank",
    body: "Open To pay, copy the Interac details, and send the transfer from your bank. Tap I've Paid, and the bill owner confirms it in Activity. FareShare does not move money.",
    points: [
      "See what you owe and what you're owed on Home",
      "Open your banking app from the instructions",
      "Confirm or deny payments, and check History later",
    ],
  },
] as const;

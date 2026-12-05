export const BRAND = {
  name: "Rare Rootz Farm",
  shortName: "RARE ROOTZ",
  phoneDisplay: "+91 99756 68387",
  phoneRaw: "919975668387",
  instagramHandle: "@rarerootz",
  instagramUrl: "https://instagram.com/rarerootz",
  defaultWhatsAppMessage:
    "Hi Rare Rootz Farm, I'd like to request today's B2B rate card / open a kitchen supply account.",
} as const;

export function buildWhatsAppUrl(message: string = BRAND.defaultWhatsAppMessage): string {
  return `https://wa.me/${BRAND.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export const TRUST_METRICS = [
  {
    metric: "24-Hr Harvest-to-Door",
    detail: "Cut at 4:30 AM, at your receiving bay before morning mise-en-place",
  },
  {
    metric: "50+ Exotic & Native Varieties",
    detail: "Single-vendor consolidation from microgreens to graded Nashik staples",
  },
  {
    metric: "Graded & Kitchen-Sorted",
    detail: "Uniform caliper sizing & staged ripeness with <2% trim waste",
  },
  {
    metric: "GST & HoReCa Billing",
    detail: "HSN-mapped invoices, weigh-slips & 7–30 day hospitality credit cycles",
  },
] as const;

export const B2B_FAQS = [
  {
    question: "What are your daily order cut-off and morning delivery timings?",
    answer:
      "Send your daily kitchen indent by 9:00 PM on WhatsApp (+91 99756 68387) for guaranteed next-morning delivery between 6:30 AM and 8:30 AM—right before morning prep begins. Early-bird hotel bakery/breakfast drops (6:00 AM) can be scheduled for contract accounts.",
  },
  {
    question: "What is the Minimum Order Quantity (MOQ) for commercial kitchens?",
    answer:
      "Our blended daily MOQ is just ₹1,500 or 15 kg across all categories combined. You can mix 2 punnets of Genovese Micro-Basil, 3 kg of Hass Avocados, and 10 kg of Graded Nashik Onions in a single drop—no forced bulk mandi sacks.",
  },
  {
    question: "How does your replacement guarantee work on damaged or off-spec items?",
    answer:
      "Every delivery comes with a printed dual-copy Kitchen Weigh-Slip. Your storekeeper or Sous Chef checks weight and spec at the receiving bay. Any item that doesn't meet agreed grading is deducted immediately via instant credit note or replaced on the express route—zero back-and-forth.",
  },
  {
    question: "Do you offer credit cycles and GST-compliant invoicing for registered hospitality accounts?",
    answer:
      "Yes. Registered hotels, cafés, cloud kitchens, and catering groups receive full GST-compliant invoices (with accurate HSN codes for fresh produce exemptions and packaged lines), consolidated weekly/fortnightly statements, and 7-day, 15-day, or 30-day credit terms upon KYC onboarding.",
  },
  {
    question: "Can we lock weekly or monthly contract pricing to protect food cost?",
    answer:
      "Absolutely. Purchase Managers can choose between our Live Daily Morning Rate Card (benchmarked below retail distributor rates) or Fixed 7-Day / 30-Day Contract Slabs on high-volume SKUs like Zucchini, Bell Peppers, Lettuce mixes, and Graded Staples to stabilize menu food-cost percentages.",
  },
] as const;

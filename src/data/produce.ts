export type ProduceCategory =
  | "All Produce"
  | "Exotic Vegetables"
  | "Microgreens & Herbs"
  | "Hydroponic & Leafy Greens"
  | "Graded Indian Staples";

export type AvailabilityStatus = "In Season" | "Limited";

export interface ProduceItem {
  id: string;
  name: string;
  hindiOrLocalTag: string;
  category: Exclude<ProduceCategory, "All Produce">;
  availability: AvailabilityStatus;
  gradingSpec: string;
  packOptions: string;
  defaultUnit: string;
  minQty: number;
  stepQty: number;
  storageTemp: string;
  chefNote: string;
  artworkKey:
    | "zucchini"
    | "bell-peppers"
    | "asparagus"
    | "avocado"
    | "baby-corn"
    | "purple-cabbage"
    | "arugula"
    | "micro-basil"
    | "red-amaranth"
    | "italian-herbs"
    | "butterhead"
    | "baby-spinach"
    | "nashik-onions"
    | "byadgi-chilies"
    | "curry-leaves"
    | "cherry-tomatoes";
}

export const PRODUCE_CATEGORIES: ProduceCategory[] = [
  "All Produce",
  "Exotic Vegetables",
  "Microgreens & Herbs",
  "Hydroponic & Leafy Greens",
  "Graded Indian Staples",
];

export const PRODUCE_CATALOG: ProduceItem[] = [
  {
    id: "zucchini-green-yellow",
    name: "Green & Golden Zucchini",
    hindiOrLocalTag: "Courgette • Dual-Color Available",
    category: "Exotic Vegetables",
    availability: "In Season",
    gradingSpec: "Uniform 200–250g | Straight 18–20 cm",
    packOptions: "Crates / 5 kg • Loose kg",
    defaultUnit: "kg",
    minQty: 1,
    stepQty: 1,
    storageTemp: "7–10°C",
    chefNote: "Firm glossy skin, zero spongy seed core—ideal for grill marks & carpaccio.",
    artworkKey: "zucchini",
  },
  {
    id: "bell-peppers-colored",
    name: "Yellow & Red Bell Peppers",
    hindiOrLocalTag: "Polyhouse A-Grade Capsicum",
    category: "Exotic Vegetables",
    availability: "In Season",
    gradingSpec: "4-Lobe Blocky 180–220g | 7mm Thick Wall",
    packOptions: "5 kg Ventilated Carton • Loose kg",
    defaultUnit: "kg",
    minQty: 1,
    stepQty: 1,
    storageTemp: "7–9°C",
    chefNote: "High Brix crunch and uniform dice yield for Asian wok, pizza & fajita lines.",
    artworkKey: "bell-peppers",
  },
  {
    id: "green-asparagus",
    name: "Tender Green Asparagus",
    hindiOrLocalTag: "High-Altitude Farm Spears",
    category: "Exotic Vegetables",
    availability: "Limited",
    gradingSpec: "10–12mm Medium Spears | Tightly Closed Tips",
    packOptions: "250g Tied Bunch • 1 kg Bundle",
    defaultUnit: "kg",
    minQty: 1,
    stepQty: 1,
    storageTemp: "2–4°C",
    chefNote: "Minimal woody butt (<2 cm trim); blanches bright emerald in 90 seconds.",
    artworkKey: "asparagus",
  },
  {
    id: "hass-avocado",
    name: "Hass Avocado (Ripeness-Staged)",
    hindiOrLocalTag: "Ready-to-Slice & 48-Hr Hold",
    category: "Exotic Vegetables",
    availability: "In Season",
    gradingSpec: "Count 16–18 (200–240g) | Creamy High-Oil",
    packOptions: "4 kg Padded Tray • Loose kg",
    defaultUnit: "kg",
    minQty: 1,
    stepQty: 1,
    storageTemp: "5–8°C",
    chefNote: "Sorted 50% ready for morning brunch toast & 50% firm-breaking on request.",
    artworkKey: "avocado",
  },
  {
    id: "baby-corn-peeled",
    name: "Peeled Golden Baby Corn",
    hindiOrLocalTag: "Hand-Shucked Dawn Harvest",
    category: "Exotic Vegetables",
    availability: "In Season",
    gradingSpec: "Uniform 7–9 cm Finger Length | Silk-Free",
    packOptions: "1 kg Breathable Pack • 5 kg Crate",
    defaultUnit: "kg",
    minQty: 1,
    stepQty: 1,
    storageTemp: "2–4°C",
    chefNote: "Zero prep labor—straight from chiller pack into tempura batter or robata grill.",
    artworkKey: "baby-corn",
  },
  {
    id: "purple-cabbage",
    name: "Tight-Head Purple Cabbage",
    hindiOrLocalTag: "Red Slaw & Pickle Grade",
    category: "Exotic Vegetables",
    availability: "In Season",
    gradingSpec: "Dense 750g–1.1 kg Heads | Trimmed Outer Leaf",
    packOptions: "Crates / 10 kg • Loose kg",
    defaultUnit: "kg",
    minQty: 2,
    stepQty: 1,
    storageTemp: "1–4°C",
    chefNote: "Deep violet internal layering with crisp snap for tacos, slaws & ferments.",
    artworkKey: "purple-cabbage",
  },
  {
    id: "cherry-tomatoes-vine",
    name: "Vine-Ripened Cherry Tomatoes",
    hindiOrLocalTag: "Ruby Red & Sunburst Yellow",
    category: "Exotic Vegetables",
    availability: "In Season",
    gradingSpec: "15–18g Uniform Round | Brix 8.5+ Sweet",
    packOptions: "1 kg Vented Punnet Box • 5 kg",
    defaultUnit: "kg",
    minQty: 1,
    stepQty: 1,
    storageTemp: "10–12°C",
    chefNote: "Crack-free taut skin that blisters cleanly without turning watery in pasta pans.",
    artworkKey: "cherry-tomatoes",
  },
  {
    id: "wild-arugula",
    name: "Peppery Wild Rocket (Arugula)",
    hindiOrLocalTag: "Serrated Italian Roquette",
    category: "Hydroponic & Leafy Greens",
    availability: "In Season",
    gradingSpec: "Dry-Spun Baby Leaf 6–8 cm | Zero Yellowing",
    packOptions: "250g Box • 1 kg Chef Pillow Pack",
    defaultUnit: "kg",
    minQty: 1,
    stepQty: 1,
    storageTemp: "2–4°C",
    chefNote: "Punchy mustard-pepper finish for Neapolitan sourdough pizzas & carpaccio.",
    artworkKey: "arugula",
  },
  {
    id: "hydroponic-butterhead-mix",
    name: "Hydroponic Butterhead & Lollo Rosso",
    hindiOrLocalTag: "NFT Clean-Room Salad Heads",
    category: "Hydroponic & Leafy Greens",
    availability: "In Season",
    gradingSpec: "Root-Cup Intact | 180–220g Living Heads",
    packOptions: "1 kg Crate (5 Heads)",
    defaultUnit: "crates",
    minQty: 1,
    stepQty: 1,
    storageTemp: "2–5°C",
    chefNote: "5-day chiller shelf life; sweet buttery heart + frilly burgundy loft on plates.",
    artworkKey: "butterhead",
  },
  {
    id: "baby-spinach-hydro",
    name: "Zero-Grit Baby Spinach",
    hindiOrLocalTag: "Tender 4 cm Salad & Wilt Leaf",
    category: "Hydroponic & Leafy Greens",
    availability: "In Season",
    gradingSpec: "Stem-Trimmed, Soil-Free | Triple Air-Cleaned",
    packOptions: "500g Chef Bag • 2 kg Box",
    defaultUnit: "kg",
    minQty: 1,
    stepQty: 1,
    storageTemp: "2–4°C",
    chefNote: "Saves 30 mins of sink washing; zero sand grit in smoothies, Florentine or salads.",
    artworkKey: "baby-spinach",
  },
  {
    id: "micro-basil-genovese",
    name: "Genovese Micro-Basil",
    hindiOrLocalTag: "Fine-Dine Aromatic Garnish",
    category: "Microgreens & Herbs",
    availability: "In Season",
    gradingSpec: "Cotyledon + First True Leaf | Intense Clove-Sweet",
    packOptions: "100g Clamshell Punnet",
    defaultUnit: "punnets",
    minQty: 1,
    stepQty: 1,
    storageTemp: "4–6°C",
    chefNote: "Harvested dry to prevent blackening; 1 punnet garnishes ~45–60 tasting plates.",
    artworkKey: "micro-basil",
  },
  {
    id: "red-amaranth-micro",
    name: "Crimson Red Amaranth Micros",
    hindiOrLocalTag: "High-Contrast Neon Pink Stem",
    category: "Microgreens & Herbs",
    availability: "In Season",
    gradingSpec: "4–5 cm Upright Shoots | Vivid Magenta Hue",
    packOptions: "100g Breathable Punnet",
    defaultUnit: "punnets",
    minQty: 1,
    stepQty: 1,
    storageTemp: "3–5°C",
    chefNote: "Delicate earthy-beet note and electric color pop against dark ceramic plating.",
    artworkKey: "red-amaranth",
  },
  {
    id: "italian-sweet-basil-rosemary",
    name: "Italian Sweet Basil & Rosemary",
    hindiOrLocalTag: "Pesto & Infusion Grade Herbs",
    category: "Microgreens & Herbs",
    availability: "In Season",
    gradingSpec: "Lush Top-Cut Sprigs | Zero Woody Stalks",
    packOptions: "250g Aroma-Lock Pack",
    defaultUnit: "packs",
    minQty: 1,
    stepQty: 1,
    storageTemp: "8–10°C",
    chefNote: "High essential-oil content for bright emerald pesto, focaccia & cocktail bar garnishes.",
    artworkKey: "italian-herbs",
  },
  {
    id: "graded-nashik-onions",
    name: "Graded Nashik Red Onions (55mm+)",
    hindiOrLocalTag: "Cured Single-Center Export Spec",
    category: "Graded Indian Staples",
    availability: "In Season",
    gradingSpec: "Uniform 55–65mm | Dry Copper Skin, Zero Sprout",
    packOptions: "10 kg Mesh Bag • 25 kg Crate",
    defaultUnit: "kg",
    minQty: 5,
    stepQty: 5,
    storageTemp: "Ambient Dry",
    chefNote: "Fast peeling speed for commis prep and consistent caramelization in base gravies.",
    artworkKey: "nashik-onions",
  },
  {
    id: "byadgi-guntur-chilies",
    name: "Byadgi & Guntur Chilies (Sorted)",
    hindiOrLocalTag: "High-ASTA Color & Heat Paired",
    category: "Graded Indian Staples",
    availability: "Limited",
    gradingSpec: "Sun-Cured Wrinkled Pod & Fresh Green Lots | Stemless Option",
    packOptions: "1 kg Sealed Pack • 5 kg Sack",
    defaultUnit: "kg",
    minQty: 1,
    stepQty: 1,
    storageTemp: "Cool Dry",
    chefNote: "Natural ruby rogan oil release without synthetic color for coastal & tandoor kitchens.",
    artworkKey: "byadgi-chilies",
  },
  {
    id: "farm-curry-leaves",
    name: "Residue-Free Farm Curry Leaves",
    hindiOrLocalTag: "Kadi Patta • High-Oil Heirloom",
    category: "Graded Indian Staples",
    availability: "In Season",
    gradingSpec: "Spot-Free Dark Green Sprigs | Dew-Picked 5 AM",
    packOptions: "500g Kitchen Bundle",
    defaultUnit: "bundles",
    minQty: 1,
    stepQty: 1,
    storageTemp: "4–6°C",
    chefNote: "Explosive citrus-nutty aroma on tempering; zero black leaf spots.",
    artworkKey: "curry-leaves",
  },
];

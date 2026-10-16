import type { DemoListing } from "../components/ListingCard";

export const demoListings: DemoListing[] = [
  {
    title: { ar: "سيارة تويوتا كورولا 2022 للإيجار", fr: "Toyota Corolla 2022 à louer" },
    categoryKey: "category.vehicles",
    iconName: "car",
    pricePerDay: 3500,
    location: { ar: "الجزائر العاصمة", fr: "Alger Centre" },
    wilaya: { ar: "الجزائر", fr: "Alger" },
  },
  {
    title: { ar: "كاميرا كانون EOS R6 مع عدسات", fr: "Caméra Canon EOS R6 avec objectifs" },
    categoryKey: "category.cameras",
    iconName: "camera",
    pricePerDay: 1200,
    location: { ar: "وهران", fr: "Oran" },
    wilaya: { ar: "وهران", fr: "Oran" },
  },
  {
    title: { ar: "مولد كهربائي 10 كيلوواط", fr: "Générateur électrique 10 kW" },
    categoryKey: "category.construction",
    iconName: "construction",
    pricePerDay: 5000,
    location: { ar: "قسنطينة", fr: "Constantine" },
    wilaya: { ar: "قسنطينة", fr: "Constantine" },
  },
  {
    title: { ar: "شقة مفروشة ف1 وسط المدينة", fr: "Appartement meublé F1 centre-ville" },
    categoryKey: "category.realestate",
    iconName: "building",
    pricePerDay: 8000,
    location: { ar: "عنابة", fr: "Annaba" },
    wilaya: { ar: "عنابة", fr: "Annaba" },
  },
  {
    title: { ar: "خيمة عائلية 6 أشخاص + معدات", fr: "Tente familiale 6 places + équipement" },
    categoryKey: "category.camping",
    iconName: "tent",
    pricePerDay: 800,
    location: { ar: "تيزي وزو", fr: "Tizi Ouzou" },
    wilaya: { ar: "تيزي وزو", fr: "Tizi Ouzou" },
  },
  {
    title: { ar: "بلايستيشن 5 + ألعاب", fr: "PlayStation 5 + jeux" },
    categoryKey: "category.electronics",
    iconName: "electronics",
    pricePerDay: 600,
    location: { ar: "سطيف", fr: "Sétif" },
    wilaya: { ar: "سطيف", fr: "Sétif" },
  },
];

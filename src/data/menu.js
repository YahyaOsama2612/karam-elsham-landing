/* Menu, prices and photo file names — from Karam El Sham's online ordering page. */

const it = (ar, en, price, img, dAr = "", dEn = "") => ({
  id: en.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  name: { ar, en }, price, img, desc: { ar: dAr, en: dEn },
});

export const MENU = [
  {
    id: "sandwiches", label: { ar: "سندوتشات الشاورما", en: "Shawarma Sandwiches" },
    items: [
      it("ساندوتش شاورما دجاج", "Chicken Shawarma Sandwich", 100, "1796723678065-394596946.png"),
      it("ساندوتش شاورما لحمة", "Meat Shawarma Sandwich", 135, "1796723893564-797124497.png"),
      it("ساندوتش شاورما فرنسي دجاج", "French Chicken Shawarma Sandwich", 115, "1796723954842-777393477.png"),
      it("ساندوتشات شاورما ميكس", "Mix Shawarma Sandwiches", 120, "1796723583534-205480852.png"),
    ],
  },
  {
    id: "fattah", label: { ar: "فتات", en: "Fattah" },
    items: [
      it("قنبلة الكرم", "Qonbolet El Karam", 115, "1796722856796-956076365.png"),
      it("فتة شاورما ميكس", "Mix Shawarma Fattah", 145, "1796722646794-926537055.png"),
      it("فتة شاورما لحم", "Meat Shawarma Fattah", 130, "1796722384520-727489488.png"),
      it("فتة شاورما دجاج", "Chicken Shawarma Fattah", 115, "1796722536289-197869223.png"),
    ],
  },
  {
    id: "maria", label: { ar: "الماريا", en: "Maria" },
    items: [
      it("تشيزي ماريا", "Cheesy Maria", 180, "1796721499707-163645258.png"),
      it("ماريا ميكس", "Maria Mix", 175, "1796721799939-505002324.png"),
      it("وجبة ماريا شاورما دجاج", "Chicken Shawarma Maria Meal", 160, "1796721980644-50257830.png"),
      it("وجبة ماريا شاورما لحم", "Meat Shawarma Maria Meal", 185, "1796721903701-275473563.png"),
    ],
  },
  {
    id: "meals", label: { ar: "وجبات الشاورما", en: "Shawarma Meals" },
    items: [
      it("وجبة شاورما عربي دبل ميكس", "Double Arabic Mix Shawarma Meal", 300, "1796725747566-716177759.jpeg"),
      it("وجبة شاورما عربي دبل دجاج", "Double Arabic Chicken Shawarma Meal", 250, "1796725592859-804933424.jpeg"),
      it("وجبة شاورما عربي دبل لحم", "Double Arabic Meat Shawarma Meal", 325, "1796725652308-555599622.jpeg"),
      it("وجبة شاورما عربي دجاج", "Arabic Chicken Shawarma Meal", 160, "1796724233386-230338281.jpeg"),
      it("وجبة شاورما عربي لحم", "Arabic Meat Shawarma Meal", 200, "1796724351666-21618259.jpeg"),
    ],
  },
  {
    id: "sides", label: { ar: "المقبلات", en: "Sides" },
    items: [
      it("شيدر فرايز", "Cheddar Fries", 85, "1796723114206-507158892.jpeg"),
      it("باكت بطاطس محمرة", "French Fries Pack", 40, "1796723324173-951142608.jpeg"),
      it("ثومية", "Garlic Sauce", 20, "1796723164679-711348137.jpeg"),
      it("ثومية سبايسي", "Spicy Garlic Sauce", 20, "1796723236441-572046478.jpeg"),
    ],
  },
];

export const ALL_ITEMS = MENU.flatMap((c) => c.items.map((i) => ({ ...i, cat: c.id })));
export const byId = (id) => {
  const found = ALL_ITEMS.find((i) => i.id === id);
  if (!found) throw new Error(`Unknown menu item: ${id}`);
  return found;
};

export const ADDONS = [];

export const MARQUEE = ["cheesy-maria", "qonbolet-el-karam", "meat-shawarma-sandwich", "mix-shawarma-fattah", "maria-mix",
  "double-arabic-mix-shawarma-meal", "cheddar-fries", "chicken-shawarma-sandwich", "garlic-sauce"];
export const STRIP = ["cheesy-maria", "mix-shawarma-fattah", "maria-mix", "double-arabic-chicken-shawarma-meal", "meat-shawarma-sandwich",
  "qonbolet-el-karam", "cheddar-fries", "double-arabic-mix-shawarma-meal", "chicken-shawarma-sandwich", "meat-shawarma-fattah", "french-fries-pack", "mix-shawarma-sandwiches"];
export const MOODS = [
  { id: "sandwich", cats: ["sandwiches", "maria"] },
  { id: "fattah", cats: ["fattah"] },
  { id: "squad", cats: ["meals"] },
];

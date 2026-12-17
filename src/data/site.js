/* Site-wide constants: order link, contacts, branches. */

export const BRAND = { ar: "كرم الشام", en: "Karam El Sham", mark: "KARAM", short: "ك" };

export const ORDER_URL = "https://karamelsham.site/home/restaurants/karamelsham/restaurant";

export const LOGO = "https://keetobcknd.keeto.org/uploads/restaurants/5e22de0c-1a3a-437b-8f04-6c4a17a2ce27.jpeg";

export const LINKS = {
  instagram: "https://www.instagram.com/karamelshamfoods",
  order: ORDER_URL,
};

export const HOTLINE = { label: "19509", tel: "19509" };
export const IG_FOLLOWERS_K = 564;

export const mapUrl = (q) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);

/* Branch listed on the online ordering site */
export const BRANCHES = [
  {
    name: { ar: "كرم الشام سموحة", en: "Karam El Sham Smouha" },
    area: { ar: "سموحة، الإسكندرية", en: "Smouha, Alexandria" },
    address: {
      ar: "دوران سموحة، أول ميدان فيكتور عمانويل، الإسكندرية",
      en: "Smouha roundabout, start of Victor Emmanuel Square, Alexandria",
    },
    map: mapUrl("كرم الشام ميدان فيكتور عمانويل سموحة الإسكندرية"),
  },
];

/* Areas with branches (from the brand's banner) */
export const AREAS = [
  { ar: "سموحة", en: "Smouha" }, { ar: "سوتر", en: "Sotér" }, { ar: "العجمي", en: "Agami" },
  { ar: "العصافرة", en: "Asafra" }, { ar: "زهراء المعادي", en: "Zahraa El Maadi" },
  { ar: "مصر الجديدة", en: "Heliopolis" }, { ar: "وسط البلد", en: "Downtown" }, { ar: "شبرا", en: "Shubra" },
  { ar: "حلوان", en: "Helwan" }, { ar: "الألف مسكن", en: "Alf Maskan" }, { ar: "المهندسين", en: "Mohandessin" },
  { ar: "الجيزة", en: "Giza" }, { ar: "أكتوبر", en: "October" }, { ar: "المنصورة", en: "Mansoura" },
];

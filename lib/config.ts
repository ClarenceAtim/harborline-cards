// Central, editable store configuration. Harborline Cards is an EU store:
// prices are in EUR and checkout is set up for European delivery.

export const store = {
  name: "Harborline Cards",
  tagline: "Sealed sports cards, Pokémon boxes and trading card game products for collectors in Europe",
  phone: "9173231461",
  phoneDisplay: "+1 917 323 1461",
  phoneIntl: "+19173231461", // existing contact number, shown in international format
  announcement: "Prices in EUR · Europe shipping €50 flat per order · Sealed hobby boxes, blasters and booster packs",
  currency: "EUR",
  // Public contact email is intentionally blank. Fill in when the seller provides one.
  publicContactEmail: "",
};

// Bob's Europe shipping specification for the transferred store.
export const EUROPE_SHIPPING_CENTS = 5000;
export const EUROPE_SHIPPING_EUR = 50;
export const EUROPE_SHIPPING_TEXT = "Europe shipping: €50 flat per order, delivery in about 3 days, import tax included";

// Delivery countries offered at checkout: the EU plus the United Kingdom,
// Switzerland and Norway.
export const checkoutCountries = [
  "Austria",
  "Belgium",
  "Bulgaria",
  "Croatia",
  "Cyprus",
  "Czechia",
  "Denmark",
  "Estonia",
  "Finland",
  "France",
  "Germany",
  "Greece",
  "Hungary",
  "Ireland",
  "Italy",
  "Latvia",
  "Lithuania",
  "Luxembourg",
  "Malta",
  "Netherlands",
  "Poland",
  "Portugal",
  "Romania",
  "Slovakia",
  "Slovenia",
  "Spain",
  "Sweden",
  "United Kingdom",
  "Switzerland",
  "Norway",
] as const;

export type PaymentMethodId =
  | "bank_transfer" | "zelle" | "cashapp" | "paypal" | "venmo" | "chime" | "crypto"
  | "mobile_money" | "cash_on_delivery";

export type PaymentMethod = {
  id: PaymentMethodId;
  label: string;
  description: string;
  enabled: boolean; // ONLY enable what the seller actually supports. Set to false to hide one.
};

export const paymentMethods: PaymentMethod[] = [
  { id: "bank_transfer", label: "SEPA bank transfer", description: "The seller emails SEPA bank details (IBAN and account name) after reviewing your order.", enabled: true },
  { id: "crypto", label: "Crypto (Bitcoin, USDT and more)", description: "The seller emails the wallet address and exact EUR amount after reviewing your order.", enabled: true },
  // Legacy/non-EU methods stay disabled for the EU store. Their IDs remain so
  // old orders can still be labelled in admin.
  { id: "zelle", label: "Zelle", description: "Not offered for Europe orders.", enabled: false },
  { id: "cashapp", label: "Cash App", description: "Not offered for Europe orders.", enabled: false },
  { id: "paypal", label: "PayPal", description: "Not offered for Europe orders.", enabled: false },
  { id: "venmo", label: "Venmo", description: "Not offered for Europe orders.", enabled: false },
  { id: "chime", label: "Chime", description: "Not offered for Europe orders.", enabled: false },
  { id: "mobile_money", label: "Mobile money", description: "Not offered for Europe orders.", enabled: false },
  { id: "cash_on_delivery", label: "Cash on delivery", description: "Not offered for Europe orders.", enabled: false },
];

export const enabledPaymentMethods = () => paymentMethods.filter((m) => m.enabled);

export const siteUrl = () => process.env.SITE_URL?.replace(/\/$/, "") || "http://localhost:3000";

export const orderStatuses = [
  "pending",
  "awaiting_payment",
  "paid",
  "processing",
  "shipped",
  "completed",
  "cancelled",
] as const;

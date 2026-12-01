// Harborline Cards is an EU store: EUR is the store currency.
//
// Most code-catalog rows were originally sourced in USD. For the EU transfer,
// a product uses an EU-verified EUR price when one is listed below or on the
// row itself; otherwise its USD source price is converted at EUR_USD_RATE and
// its source note says "converted, not EU-verified". Never present a converted
// price as a checked European market price.

import type { Currency } from "./format";

export const EUR_USD_RATE = 1.0785;

export const isEuropeanEdition = (slug: string) =>
  /-(french|german|spanish)-edition$/.test(slug);

// USD -> EUR, rounded to the cent.
export const usdToEur = (usd: number) => Math.round((usd / EUR_USD_RATE) * 100) / 100;

// Kept for legacy order/admin compatibility. New storefront pricing is EUR.
export const eurToUsd = (eur: number) => Math.round(eur * EUR_USD_RATE * 100) / 100;

export type EuVerifiedPrice = { eur: number; source: string };

// EUR prices checked against European listings on 2026-12-01. The three
// European-edition rows in lib/products.ts carry their own EUR sources from
// 2026-11-21 and are not repeated here.
export const EU_VERIFIED_PRICES: Record<string, EuVerifiedPrice> = {
  "pokemon-scarlet-and-violet-paldea-evolved-booster-box": {
    eur: 209.99,
    source:
      "TCGBoxShop public listing, checked 2026-12-01: https://tcgboxshop.com/product/scarlet-violet-paldea-evolved-booster-box",
  },
  "pokemon-mega-evolution-elite-trainer-box": {
    eur: 119,
    source:
      "DexCompare EU price guide, checked 2026-12-01: https://dexcompare.io/eu/guides/pokemon-booster-box-vs-etb-value",
  },
  "pokemon-mega-evolution-phantasmal-flames-elite-trainer-box": {
    eur: 119.99,
    source:
      "DexCompare EU price guide, checked 2026-12-01: https://dexcompare.io/eu/guides/pokemon-booster-box-vs-etb-value",
  },
  "pokemon-mega-evolution-pitch-black-elite-trainer-box": {
    eur: 65,
    source:
      "DexCompare EU price guide, checked 2026-12-01: https://dexcompare.io/eu/guides/pokemon-booster-box-vs-etb-value",
  },
  "pokemon-mega-evolution-chaos-rising-elite-trainer-box": {
    eur: 69.99,
    source:
      "DexCompare EU price guide, checked 2026-12-01: https://dexcompare.io/eu/guides/pokemon-booster-box-vs-etb-value",
  },
  "one-piece-tcg-romance-dawn-booster-box": {
    eur: 1199.99,
    source:
      "TCGKing.nl public listing, checked 2026-12-01: https://tcgking.nl/products/one-piece-romance-dawn-op-01-booster-box-24-packs-english",
  },
};

// Totals keep the old two-currency shape so legacy orders still render, but
// new EU orders only fill EUR.
export type TotalsByCurrency = { USD: number; EUR: number };

export const emptyTotals = (): TotalsByCurrency => ({ USD: 0, EUR: 0 });

// The order-level currency. MIXED only describes legacy pre-transfer orders.
export type OrderCurrency = Currency | "MIXED";

export function orderCurrencyOf(totals: TotalsByCurrency): OrderCurrency {
  if (totals.USD > 0 && totals.EUR > 0) return "MIXED";
  if (totals.USD > 0) return "USD";
  return "EUR";
}

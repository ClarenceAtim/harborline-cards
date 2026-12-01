// Keywords, titles and descriptions used for SEO. Harborline targets buyers
// in Europe: prices are EUR and shipping copy uses the Europe shipping line.
import type { Metadata } from "next";

export const siteTitle = "Harborline Cards Europe | Sealed Sports Cards, Pokémon & TCG Boxes in EUR";

export const siteDescription =
  "Shop sealed hobby boxes, blasters and booster boxes in Europe with EUR prices: baseball, basketball, football, soccer, hockey, Pokémon, Magic, One Piece, Yu-Gi-Oh! and Dragon Ball cards. Europe shipping €50 flat per order.";

export const siteKeywords = [
  "trading cards Europe", "sealed cards Europe", "buy Pokémon booster box Europe", "Pokémon cards EUR",
  "sports cards", "trading cards", "sealed hobby boxes", "hobby box", "blaster box", "booster box",
  "Pokémon cards", "Pokémon booster box", "Pokémon elite trainer box", "Pokémon tin",
  "baseball cards", "basketball cards", "football cards", "soccer cards", "hockey cards",
  "Topps Chrome", "Panini Prizm", "Bowman Chrome", "Upper Deck",
  "Magic: The Gathering", "One Piece card game", "Yu-Gi-Oh", "Dragon Ball Super card game",
  "buy sealed cards online Europe", "trading card store Europe", "sealed TCG boxes EUR",
];

const eu = " Prices in EUR. Europe shipping €50 flat per order, about 3 days, import tax included.";

export const categorySeo: Record<string, { title: string; description: string; intro: string }> = {
  baseball: {
    title: "Baseball Cards Europe: Hobby Boxes, Blasters & Mega Boxes",
    description: "Shop sealed baseball card boxes in Europe: Topps Chrome, Bowman Chrome, Panini Prizm and Select hobby boxes, blasters and mega boxes." + eu,
    intro: "Browse sealed baseball cards for collectors in Europe: hobby boxes, blaster boxes and mega boxes from Topps, Bowman, Panini and Leaf.",
  },
  basketball: {
    title: "Basketball Cards Europe: Panini Hobby Boxes",
    description: "Shop sealed basketball card hobby boxes in Europe including Panini Noir and Panini Origins." + eu,
    intro: "Browse sealed basketball cards in Europe, including Panini hobby boxes.",
  },
  football: {
    title: "Football Cards Europe: Hobby Boxes & Sealed Boxes",
    description: "Shop sealed football card boxes in Europe: Panini Prizm, Select, Contenders, Gold Standard, Leaf Trinity and ONIT." + eu,
    intro: "Browse sealed football cards in Europe from Panini, Leaf and ONIT, including hobby boxes and specialty boxes.",
  },
  soccer: {
    title: "Soccer Cards Europe: Topps Chrome Hobby Boxes",
    description: "Shop sealed soccer card boxes in Europe: Topps MLS Chrome, Topps Chrome Bundesliga and UEFA Club Competitions Chrome hobby boxes." + eu,
    intro: "Browse sealed soccer cards in Europe from Topps, including MLS, Bundesliga and UEFA Chrome hobby boxes. Check each product page for current stock.",
  },
  hockey: {
    title: "Hockey Cards Europe: Upper Deck Hobby Boxes & Cases",
    description: "Shop sealed hockey card products in Europe from Upper Deck, including Series 1 hobby cases and SPx hobby boxes." + eu,
    intro: "Browse sealed hockey cards in Europe from Upper Deck: hobby boxes and hobby cases. Filter by year, set and EUR price.",
  },
  "other-sports": {
    title: "Other Sports Cards Europe: Formula 1 & WWE",
    description: "Shop sealed Topps Chrome Formula 1 racing and WWE Chrome trading card boxes in Europe." + eu,
    intro: "Browse sealed trading cards in Europe from other sports and entertainment, including Topps Chrome Formula 1 and WWE Chrome.",
  },
  pokemon: {
    title: "Pokémon Cards Europe: Booster Boxes, Elite Trainer Boxes, Tins & Packs",
    description: "Shop sealed Pokémon TCG products in Europe: booster boxes, elite trainer boxes, tins, collection boxes, booster packs and blister packs." + eu,
    intro: "Browse sealed Pokémon TCG products in Europe: booster boxes, elite trainer boxes, tins, collection boxes, booster packs and blister packs from Scarlet & Violet, Sword & Shield and Mega Evolution sets.",
  },
  magic: {
    title: "Magic: The Gathering Europe: Bundles & Commander Decks",
    description: "Shop sealed Magic: The Gathering products in Europe including Reality Fracture and Foundations bundles and Commander deck cases." + eu,
    intro: "Browse sealed Magic: The Gathering products in Europe, including bundle boxes and Commander deck cases.",
  },
  "one-piece": {
    title: "One Piece Card Game Europe: Booster Boxes",
    description: "Shop One Piece card game booster boxes in Europe including OP-17, Romance Dawn and Premium Booster." + eu,
    intro: "Browse One Piece card game booster boxes in Europe. Check each product page for current stock.",
  },
  "yu-gi-oh": {
    title: "Yu-Gi-Oh! Cards Europe: Booster Boxes",
    description: "Shop Yu-Gi-Oh! trading card game booster boxes in Europe, including Chaos Origins." + eu,
    intro: "Browse Yu-Gi-Oh! trading card game booster boxes and sealed products in Europe.",
  },
  "dragon-ball": {
    title: "Dragon Ball Super Card Game Europe: Fusion World Booster Boxes",
    description: "Shop Dragon Ball Super card game booster boxes in Europe: Fusion World Ultra Limit, Saiyan's Pride and Dual Evolution." + eu,
    intro: "Browse Dragon Ball Super card game booster boxes in Europe, including Fusion World sets. Check each product page for current stock.",
  },
  "other-tcg": {
    title: "Other Trading Card Games Europe & Entertainment Cards",
    description: "Shop other sealed trading card products in Europe, including Topps Mars Attacks." + eu,
    intro: "Browse other sealed trading card games and entertainment card products in Europe.",
  },
};

// Metadata for a category's own page (app/<slug>/page.tsx): same title/description as
// the old /shop?category= view, canonical to the real page. The store has one
// English version, so hreflang points en and x-default to the same canonical.
export function categoryPageMetadata(slug: string): Metadata {
  const seo = categorySeo[slug];
  if (!seo) return {};
  const canonical = `/${slug}`;
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical, languages: { en: canonical, "x-default": canonical } },
  };
}

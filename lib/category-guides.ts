// Buying-guide content for category pages. Factual, format-level guidance only:
// exact contents and odds vary by release, so buyers are pointed to the
// manufacturer's checklist for the specific product.

export type CategoryGuide = {
  heading: string;
  sections: { title: string; body: string }[];
  faqs: { question: string; answer: string }[];
};

export const categoryGuides: Record<string, CategoryGuide> = {
  pokemon: {
    heading: "Pokémon sealed products in Europe: buying guide",
    sections: [
      {
        title: "Elite Trainer Box vs booster box vs blister",
        body: "An Elite Trainer Box is built for players and collectors who want booster packs plus play accessories in one box. A booster box holds more packs and suits collectors opening a full display. Blister packs and sleeved boosters are the smallest sealed option, good for trying a set or adding a few packs to an order. Exact contents differ by release, so check each product's specifications and the manufacturer's checklist before ordering.",
      },
      {
        title: "Choosing a set",
        body: "Start with the set name and year on each product. Newer Mega Evolution and Scarlet & Violet releases are the current sealed range, while older sets appeal to collectors completing a run. European editions (German, French and Spanish) are labelled in the product name, so check the edition if the language of the cards matters to you.",
      },
      {
        title: "Buying sealed Pokémon cards in Europe",
        body: "Prices on Harborline Cards are in EUR. Europe shipping is €50 flat per order with import tax included, so the total you see at checkout is the total for delivery within Europe. Orders are requests: after you submit, the seller confirms availability and emails SEPA payment instructions. Nothing is charged online.",
      },
    ],
    faqs: [
      { question: "Are the Pokémon products factory sealed?", answer: "Yes. Harborline Cards lists sealed products only. Availability is confirmed by the seller when your order request is reviewed." },
      { question: "How much is shipping within Europe?", answer: "Europe shipping is €50 flat per order, delivery in about 3 days, with import tax included." },
      { question: "How do I pay?", answer: "Submit an order request and the seller emails SEPA bank transfer instructions after reviewing it. Nothing is charged online." },
      { question: "What is the difference between an Elite Trainer Box and a booster box?", answer: "An Elite Trainer Box combines booster packs with play accessories, while a booster box contains more packs and no accessories. Exact contents vary by release; check the product specifications." },
    ],
  },
};

export const formatGuides: Record<string, string> = {
  "Elite Trainer Box": "An Elite Trainer Box combines booster packs with play accessories such as sleeves, dice and markers. It suits players who want packs plus the extras for games, and collectors who keep the box. Exact contents vary by release; check the specifications and the manufacturer's checklist.",
  "Booster Box": "A booster box is a full display of booster packs from one set. It suits collectors who want the largest sealed opening from that release. Pack counts and odds vary by release; check the specifications.",
  "Booster Bundle Box": "A booster bundle is a smaller sealed bundle of booster packs from one set, between a single pack and a full booster box. Pack counts vary by release; check the specifications.",
  "Booster Pack": "A single sealed booster pack from this set. Good for trying a release or adding packs to a larger order.",
  "Build & Battle Box": "A Build & Battle Box is made for prerelease-style play, typically with packs and a ready-to-play component. Exact contents vary by release; check the specifications.",
  "Hobby Box": "A hobby box is the hobby-channel sealed box for this release, usually with more packs or hobby-exclusive content than retail boxes. Exact contents and odds vary; check the manufacturer's checklist.",
  "Blaster Box": "A blaster box is a retail sealed box with a smaller pack count than a hobby box. It suits collectors who want sealed product from the release at a lower entry price.",
  "Booster Case": "A booster case is a sealed case of booster boxes from one set, aimed at collectors and resellers buying in volume.",
};

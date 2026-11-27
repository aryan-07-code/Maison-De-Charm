export type CharmCategoryId =
  | "all"
  | "study"
  | "tech"
  | "style"
  | "home"
  | "sweet";

export interface CharmCategory {
  id: CharmCategoryId;
  label: string;
  shortLabel: string;
  tagline: string;
}

export interface Product {
  slug: string;
  name: string;
  subtitle: string;
  categoryLabel: string;
  category: Exclude<CharmCategoryId, "all">;
  kind: "vessel" | "charm" | "addon" | "keepsake-jar" | "daily";
  price: number;
  originalPrice?: number;
  badge?: string;
  vaultCount?: number;
  description: string;
  craftNotes: string;
  materialOptions?: string[];
  sizeOptions?: string[];
  image: string;
  gallery: string[];
  featuredInSpotlight?: boolean;
  featuredInAddons?: boolean;
  blessing?: string;
}

export interface GiftTier {
  id: "pouch" | "jar" | "tumbler";
  tierNumber: 1 | 2 | 3;
  threshold: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  retailValue: number;
  image: string;
  description: string;
}

export interface BuilderVessel {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  price: number;
  image: string;
  tagline: string;
}

export interface BuilderCharm {
  id: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  pinPosition: { top: string; left: string };
}

export interface LookbookEntry {
  id: string;
  chapter: string;
  title: string;
  caption: string;
  image: string;
  featuredSlug: string;
  aspect: "portrait" | "landscape" | "square";
}

export const FREE_SHIPPING_THRESHOLD = 1499;

export const CHARM_CATEGORIES: CharmCategory[] = [
  {
    id: "all",
    label: "All Trinkets",
    shortLabel: "All",
    tagline: "The complete enchanted vault",
  },
  {
    id: "study",
    label: "Study & Reads",
    shortLabel: "Study",
    tagline: "Bookmarks, reading lenses & quiet scholarly talismans",
  },
  {
    id: "tech",
    label: "Tech & Devices",
    shortLabel: "Tech",
    tagline: "Beaded phone straps & moonstone device charms",
  },
  {
    id: "style",
    label: "Style & Bags",
    shortLabel: "Style",
    tagline: "Pearl extenders, lockets & gilded clasps",
  },
  {
    id: "home",
    label: "Sanctuary & Home",
    shortLabel: "Home",
    tagline: "Keepsake glass jars, keys & vanity ornaments",
  },
  {
    id: "sweet",
    label: "Sweet & Delights",
    shortLabel: "Sweet",
    tagline: "Hyperrealistic honeyed patisserie charms",
  },
];

export const GIFT_TIERS: GiftTier[] = [
  {
    id: "pouch",
    tierNumber: 1,
    threshold: 999,
    title: "Embroidered Velvet Pouch",
    shortTitle: "Pencil Pouch",
    subtitle: "Soft velvet pouch with golden starlight crest",
    retailValue: 699,
    image: "/images/velvet-pencil-pouch.jpg",
    description:
      "Hand-embroidered midnight velvet keepsake pencil & brush pouch crowned with golden French crest stitching, satin zipper ribbon, and pearl tassels.",
  },
  {
    id: "jar",
    tierNumber: 2,
    threshold: 2999,
    title: "Aesthetic Cookie Jar + Charms",
    shortTitle: "Cookie Jar",
    subtitle: "Collector's miniature fluted glass sanctuary",
    retailValue: 1299,
    image: "/images/cookie-jar-cherub.jpg",
    description:
      "Hand-fluted Parisian apothecary glass jar crowned with an angelic brass lid, dangling star chains, and starter pastel keepsake trinkets.",
  },
  {
    id: "tumbler",
    tierNumber: 3,
    threshold: 4999,
    title: "Fairytale Tumbler & Cameo Box",
    shortTitle: "Fairy Tumbler",
    subtitle: "Double-wall fairytale vessel with dangling charm ring",
    retailValue: 1899,
    image: "/images/wax-sealed-gift-box.jpg",
    description:
      "Our highest atelier privilege: double-wall crystal-clear fairytale tumbler fitted with a removable brass charm loop, boxed and sealed in champagne wax.",
  },
];

export const PRODUCTS: Product[] = [
  {
    slug: "celestial-velours-charm-bag",
    name: "The Celestial Velours Charm Bag",
    subtitle: "Heirloom Velvet Sanctuary for Bespoke Trinkets",
    categoryLabel: "Atelier Sanctum Edition",
    category: "style",
    kind: "vessel",
    price: 2499,
    originalPrice: 3200,
    badge: "Limited Atelier Run",
    vaultCount: 14,
    description:
      "Hand-stitched in plush cream and midnight silk velvet, sprinkled with miniature brass constellations and accompanied by 4 keepsake starter charms designed to clip effortlessly along the delicate freshwater pearl garland loop.",
    craftNotes:
      "Each Velours Charm Bag undergoes 4 hours of meticulous manual assembling in our boutique salon. Crafted from heavy 450gsm botanical-dyed velvet with reinforced celestial jacquard interlining to cushion your treasured pendants.",
    materialOptions: ["Silicone", "Metal", "3D Bas-Relief"],
    sizeOptions: ["Small", "Medium", "Large", "Custom"],
    image: "/images/celestial-velours-cream.jpg",
    gallery: [
      "/images/celestial-velours-cream.jpg",
      "/images/velours-wax-seal-detail.jpg",
      "/images/velours-cord-detail.jpg",
      "/images/velours-lining-detail.jpg",
      "/images/velours-clasp-detail.jpg",
    ],
    featuredInSpotlight: true,
  },
  {
    slug: "aesthetic-cookie-jar",
    name: "Aesthetic Glass Cookie Jar",
    subtitle: "Keepsake Glass Sanctuary for Your Charm Trove",
    categoryLabel: "Collector's Sanctuary",
    category: "home",
    kind: "keepsake-jar",
    price: 2999,
    originalPrice: 3450,
    badge: "Collector's Sanctuary",
    vaultCount: 9,
    description:
      "Vintage sculpted fluted glass keepsake cookie jar filled with 7 lucky pastel handcrafted charms, glowing soft starlight refraction, and a secret rolled celestial scroll tied with champagne organza.",
    craftNotes:
      "Mouth-blown ribbed glass fitted with an antiqued solid brass cherub finial lid and removable starlight charm gallery rail. Wipe gently with a soft linen cloth.",
    materialOptions: ["Clear Fluted Glass", "Rose Tint", "Antique Brass Lid"],
    sizeOptions: ["Petite", "Standard", "Grand Vault"],
    image: "/images/cookie-jar-velvet.jpg",
    gallery: [
      "/images/cookie-jar-velvet.jpg",
      "/images/cookie-jar-cherub.jpg",
      "/images/cookie-jar-gilded.jpg",
      "/images/wax-sealed-gift-box.jpg",
    ],
    featuredInSpotlight: true,
  },
  {
    slug: "astral-dragonfly-pin",
    name: "The Astral Dragonfly Pin",
    subtitle: "L'Amulette du Jour • Dawn Relic Vault",
    categoryLabel: "Édition Limitée · 24h",
    category: "study",
    kind: "daily",
    price: 690,
    originalPrice: 950,
    badge: "Today's Charm",
    vaultCount: 11,
    description:
      "Revealed at dawn beneath the starlight cloche. Hand-carved antique brass filigree spine and dragonfly talisman with iridescent freshwater pearls and an etched celestial blessing.",
    craftNotes:
      "Dipped in 18k antique champagne gold and sealed against tarnish. Each dawn relic ships in a numbered cotton parchment envelope with its whispered verse.",
    materialOptions: ["Antique Brass", "18k Champagne Gold"],
    sizeOptions: ["Standard Pin", "Bookmark Clasp"],
    image: "/images/gilded-spine-charm.jpg",
    gallery: [
      "/images/gilded-spine-charm.jpg",
      "/images/water-lily-ribbon-charm.jpg",
      "/images/wax-sealed-gift-box.jpg",
    ],
    blessing:
      "“May your steps be light as dragonfly wings across quiet morning waters.” ✦",
  },
  {
    slug: "gilded-spine-charm",
    name: "Gilded Spine Charm",
    subtitle: "Heirloom Brass Bookmark with Seed Pearl & Star",
    categoryLabel: "Study Amulet",
    category: "study",
    kind: "charm",
    price: 499,
    badge: "Study Amulet",
    vaultCount: 28,
    description:
      "Dainty gilded spine brass bookmark charm crowned with a miniature hanging freshwater seed pearl and celestial star pendant, tailored for quiet library hours and leather journals.",
    craftNotes:
      "Hand-bent brass filigree curved to hug antique book spines without creasing delicate pages.",
    materialOptions: ["Brushed Brass", "Champagne Vermeil"],
    sizeOptions: ["Classic 11cm"],
    image: "/images/gilded-spine-charm.jpg",
    gallery: [
      "/images/gilded-spine-charm.jpg",
      "/images/lookbook-crystal-bowl.jpg",
    ],
  },
  {
    slug: "enchanted-lens-charm",
    name: "Enchanted Lens Charm",
    subtitle: "Antique Miniature Reading Spectacles Trinket",
    categoryLabel: "Spectacle Charm",
    category: "study",
    kind: "charm",
    price: 650,
    badge: "Spectacle Charm",
    vaultCount: 19,
    description:
      "Intricate miniature reading spectacles crafted from twisted gold wire and luminous mother-of-pearl lenses that catch afternoon sunbeams across your bag or book ribbon.",
    craftNotes:
      "Micro-hinged brass arms with iridescent natural shell inlays and secure lobster clasp.",
    materialOptions: ["Mother of Pearl", "Champagne Gold"],
    sizeOptions: ["Petite 4cm"],
    image: "/images/enchanted-lens-charm.jpg",
    gallery: [
      "/images/enchanted-lens-charm.jpg",
      "/images/lookbook-artisan-bench.jpg",
    ],
  },
  {
    slug: "celestial-phone-strap",
    name: "Celestial Phone Strap",
    subtitle: "Moonstone & Butterfly Wing Beaded Wristlet",
    categoryLabel: "Tech Amulet",
    category: "tech",
    kind: "charm",
    price: 799,
    badge: "Tech Amulet",
    vaultCount: 22,
    description:
      "Celestial beaded phone wristlet strap featuring luminous rainbow moonstones, star-dusted crystal beads, crescent accents, and an ornate golden fairy-winged butterfly charm.",
    craftNotes:
      "Double-knotted on braided nylon silk cord with universal case tether tab and 18k gold-plated swivel clasp.",
    materialOptions: ["Moonstone & Pearl", "Rose Quartz Mist"],
    sizeOptions: ["Wristlet 18cm", "Crossbody 110cm"],
    image: "/images/celestial-phone-strap.jpg",
    gallery: [
      "/images/celestial-phone-strap.jpg",
      "/images/lumiere-pearl-extender.jpg",
    ],
  },
  {
    slug: "glazed-waffle-charm",
    name: "Glazed Waffle Charm",
    subtitle: "Honeyed Patisserie Miniature Resin Trinket",
    categoryLabel: "Gourmet Trinket",
    category: "sweet",
    kind: "charm",
    price: 599,
    badge: "Gourmet Trinket",
    vaultCount: 16,
    description:
      "Miniature hyperrealistic glazed honey waffle charm sculpted by hand from archival polymer clay and amber UV-cured glaze, accented with fine gold leaf dust and engraved MDC carabiner.",
    craftNotes:
      "Triple-varnished for jewel-like gloss and paired with a custom-stamped brass carabiner clip.",
    materialOptions: ["Amber Honey Glaze", "Pastel Berry Icing"],
    sizeOptions: ["Keychain", "Bag Carabiner"],
    image: "/images/waffle-charm-gold.jpg",
    gallery: [
      "/images/waffle-charm-gold.jpg",
      "/images/waffle-charm-honey.jpg",
      "/images/waffle-charm-journal.jpg",
    ],
  },
  {
    slug: "water-lily-charm",
    name: "Sanctuaire Water Lily Charm",
    subtitle: "Cloisonné Pink Lotus & Satin Ribbon Pendant",
    categoryLabel: "Style & Bags",
    category: "style",
    kind: "charm",
    price: 749,
    badge: "Signature Motif",
    vaultCount: 15,
    description:
      "Enamel-painted pink water lily resting on gilded lily pad leaves with a central micro zircon dewdrop. Inspired by the blooming pond at the heart of Maison De Charme.",
    craftNotes:
      "Hand-fired cloisonné enamel in soft blush rose and celadon green over 18k gold-dipped brass.",
    materialOptions: ["Blush Enamel", "Milky Pearl Enamel"],
    sizeOptions: ["Standard Pendant"],
    image: "/images/water-lily-ribbon-charm.jpg",
    gallery: [
      "/images/water-lily-ribbon-charm.jpg",
      "/images/hero-water-lily.jpg",
    ],
  },
  {
    slug: "cherubin-cameo-locket",
    name: "Chérubin Cameo Locket",
    subtitle: "Mother-of-Pearl Angel Wings Filigree Pendant",
    categoryLabel: "Atelier Relic",
    category: "style",
    kind: "charm",
    price: 2200,
    badge: "Heirloom Locket",
    vaultCount: 7,
    description:
      "Handcrafted iridescent mother-of-pearl cameo pendant featuring intricate bas-relief angel wings nestled inside warm antique gilded filigree dotted with tiny seed pearls.",
    craftNotes:
      "Carved from sustainably sourced natural nacre and framed in solid antique-finish vermeil.",
    materialOptions: ["Antique Gold Vermeil"],
    sizeOptions: ["Cameo + 45cm Chain", "Clip-On Bag Locket"],
    image: "/images/cherubin-cameo-locket.jpg",
    gallery: [
      "/images/cherubin-cameo-locket.jpg",
      "/images/hero-atelier-sanctuary.jpg",
    ],
  },
  {
    slug: "ivory-silk-clasp-bag",
    name: "Ivory Silk Clasp Charm Bag",
    subtitle: "Quilted Cream Satin Carryall with Cherub Trinket",
    categoryLabel: "Signature Vessels",
    category: "style",
    kind: "vessel",
    price: 1499,
    originalPrice: 1899,
    badge: "Atelier Favorite",
    vaultCount: 12,
    description:
      "Dainty quilted pastel cream satin drawstring bag tied with champagne ribbons and pre-adorned with a miniature porcelain cherub, freshwater pearl, and golden star charm.",
    craftNotes:
      "Double-lined quilted silk satin with hidden interior charm pocket and reinforced eyelets.",
    materialOptions: ["Cream Satin", "Blush Satin"],
    sizeOptions: ["Small", "Medium"],
    image: "/images/satin-charm-pouch.jpg",
    gallery: [
      "/images/satin-charm-pouch.jpg",
      "/images/celestial-velours-cream.jpg",
      "/images/velours-cord-detail.jpg",
    ],
  },
  {
    slug: "organza-ruffle-tote",
    name: "Bags with Charms — Organza Ruffle",
    subtitle: "Quilted Satin & Ruffled Champagne Carryall",
    categoryLabel: "Atelier Exclusive",
    category: "style",
    kind: "addon",
    price: 2199,
    badge: "Atelier Exclusive",
    vaultCount: 8,
    description:
      "Ethereal tiered organza champagne tote pre-styled with a cascading pearl-and-crystal charm chain, golden bow pendant, and monogrammed MC amulet.",
    craftNotes:
      "Delicate multi-layer silk organza ruffles stitched onto a structured cream canvas core.",
    materialOptions: ["Champagne Organza", "Ivory Tulle"],
    sizeOptions: ["Petite Tote"],
    image: "/images/organza-ruffle-tote.jpg",
    gallery: [
      "/images/organza-ruffle-tote.jpg",
      "/images/satin-charm-pouch.jpg",
    ],
    featuredInAddons: true,
  },
  {
    slug: "ivory-pearl-handbag",
    name: "Structured Pearl Handbag",
    subtitle: "Ivory Atelier Mini Bag with Pearl Crown Clasp",
    categoryLabel: "Atelier Exclusive",
    category: "style",
    kind: "addon",
    price: 3499,
    badge: "Atelier Exclusive",
    vaultCount: 5,
    description:
      "Structured ivory pebble-grain mini handbag crowned with a sculptural freshwater pearl kiss-lock clasp and dedicated golden side eyelets ready for clipping your bespoke charm chains.",
    craftNotes:
      "Includes detachable crossbody leather strap, antique gold chain drop, and 2 starter floral charms.",
    materialOptions: ["Ivory Grain", "Champagne Pearl"],
    sizeOptions: ["Mini Atelier (22cm)"],
    image: "/images/ivory-pearl-handbag.jpg",
    gallery: [
      "/images/ivory-pearl-handbag.jpg",
      "/images/velours-clasp-detail.jpg",
    ],
    featuredInAddons: true,
  },
  {
    slug: "ethereal-jewellery-chains",
    name: "Ethereal Jewellery Modular Chains",
    subtitle: "18k Gold-Dipped Paperclip & Constellation Links",
    categoryLabel: "Atelier Exclusive",
    category: "style",
    kind: "addon",
    price: 1299,
    badge: "Atelier Exclusive",
    vaultCount: 20,
    description:
      "Fine 18k gold-dipped modular paperclip charm bracelets and delicate layering necklaces designed so every Maison De Charme pendant clips seamlessly between your bag and jewelry.",
    craftNotes:
      "Tarnish-resistant 18k gold over recycled sterling silver with spring-gate charm links.",
    materialOptions: ["18k Gold Vermeil"],
    sizeOptions: ["Bracelet 17cm", "Necklace 42cm", "Duo Set"],
    image: "/images/ethereal-jewellery-chains.jpg",
    gallery: [
      "/images/ethereal-jewellery-chains.jpg",
      "/images/charm-bracelet-cushion.jpg",
    ],
    featuredInAddons: true,
  },
  {
    slug: "lumiere-pearl-extender",
    name: "Lumière Pearl Extender",
    subtitle: "Baroque Pearl Chain with Winged Brass Clasp",
    categoryLabel: "Embellishments",
    category: "style",
    kind: "addon",
    price: 450,
    badge: "Add-On",
    vaultCount: 34,
    description:
      "A delicate heirloom freshwater pearl extender chain finished with a tiny winged brass lobster clasp and engraved miniature star — adds 5cm of luminous drape to any bag or necklace.",
    craftNotes:
      "Hand-wire-wrapped genuine baroque freshwater pearls on solid brass links.",
    materialOptions: ["Brushed Gold & Pearl"],
    sizeOptions: ["5cm Extender", "10cm Garland"],
    image: "/images/lumiere-pearl-extender.jpg",
    gallery: [
      "/images/lumiere-pearl-extender.jpg",
      "/images/charm-bracelet-cushion.jpg",
    ],
  },
  {
    slug: "constellation-key-clasp",
    name: "Constellation Key Clasp",
    subtitle: "Antique Brass Star Compass Key with Nacre Center",
    categoryLabel: "Sanctuary & Home",
    category: "home",
    kind: "addon",
    price: 590,
    badge: "Key Clasp",
    vaultCount: 21,
    description:
      "Chiseled antique brass skeleton key clasp engraved with midnight constellations and centered with an iridescent mother-of-pearl north star dial.",
    craftNotes:
      "Weighted heirloom brass casting with micro-pavé crystal accents and sturdy swivel trigger ring.",
    materialOptions: ["Antique Brass", "Gilded Gold"],
    sizeOptions: ["Standard 6.5cm"],
    image: "/images/constellation-key-clasp.jpg",
    gallery: [
      "/images/constellation-key-clasp.jpg",
      "/images/constellation-star-clasp.jpg",
    ],
  },
  {
    slug: "constellation-star-clasp",
    name: "L'Aurore Star Lock Clasp",
    subtitle: "Hammered Gold Locket Carabiner with North Star",
    categoryLabel: "Style & Bags",
    category: "style",
    kind: "charm",
    price: 1850,
    badge: "Signature Clasp",
    vaultCount: 10,
    description:
      "Hammered antique brass hinged roundel lock set with celestial star constellations and micro-pavé crystals — locks effortlessly onto handbag rings or pearl necklaces to anchor multiple charms.",
    craftNotes:
      "Hinged screw-lock mechanism engineered to hold up to 6 hanging trinkets securely.",
    materialOptions: ["Hammered Gold"],
    sizeOptions: ["32mm Roundel"],
    image: "/images/constellation-star-clasp.jpg",
    gallery: [
      "/images/constellation-star-clasp.jpg",
      "/images/velours-clasp-detail.jpg",
    ],
  },
  {
    slug: "celestial-charm-bracelet",
    name: "Salon Gold Charm Bracelet",
    subtitle: "Heirloom Chain with Sun, Crescent & Star Pendants",
    categoryLabel: "Style & Bags",
    category: "style",
    kind: "charm",
    price: 1650,
    badge: "Salon Piece",
    vaultCount: 17,
    description:
      "Curated Parisian charm bracelet pre-dressed with a crescent moon, sunburst medallion, freshwater pearl drops, and crystal pavé star along a fine 18k gold-dipped rolo chain.",
    craftNotes:
      "Adjustable clasp from 16cm to 19.5cm with room to clip additional Maison De Charme trinkets.",
    materialOptions: ["18k Champagne Gold"],
    sizeOptions: ["Adjustable 16-19.5cm"],
    image: "/images/charm-bracelet-cushion.jpg",
    gallery: [
      "/images/charm-bracelet-cushion.jpg",
      "/images/hero-atelier-sanctuary.jpg",
    ],
  },
];

export const BUILDER_VESSELS: BuilderVessel[] = [
  {
    id: "ivory-silk",
    slug: "ivory-silk-clasp-bag",
    name: "Ivory Silk Clasp",
    shortName: "Ivory Silk",
    price: 1499,
    image: "/images/satin-charm-pouch.jpg",
    tagline: "Quilted cream satin drawstring pouch",
  },
  {
    id: "organza-ruffle",
    slug: "organza-ruffle-tote",
    name: "Organza Ruffle Tote",
    shortName: "Organza Ruffle",
    price: 2199,
    image: "/images/organza-ruffle-tote.jpg",
    tagline: "Tiered champagne organza carryall",
  },
  {
    id: "pearl-handbag",
    slug: "ivory-pearl-handbag",
    name: "Ivory Pearl Handbag",
    shortName: "Pearl Handbag",
    price: 3499,
    image: "/images/ivory-pearl-handbag.jpg",
    tagline: "Structured pearl-clasp mini bag",
  },
  {
    id: "velours-midnight",
    slug: "celestial-velours-charm-bag",
    name: "Midnight Velours Pouch",
    shortName: "Midnight Velours",
    price: 2499,
    image: "/images/celestial-velours-midnight.jpg",
    tagline: "Embroidered constellation velvet",
  },
];

export const BUILDER_CHARMS: BuilderCharm[] = [
  {
    id: "gilded-spine",
    slug: "gilded-spine-charm",
    name: "Gilded Spine",
    price: 499,
    image: "/images/gilded-spine-charm.jpg",
    pinPosition: { top: "48%", left: "22%" },
  },
  {
    id: "celestial-strap",
    slug: "celestial-phone-strap",
    name: "Celestial Strap",
    price: 799,
    image: "/images/celestial-phone-strap.jpg",
    pinPosition: { top: "30%", left: "73%" },
  },
  {
    id: "enchanted-lens",
    slug: "enchanted-lens-charm",
    name: "Enchanted Lens",
    price: 650,
    image: "/images/enchanted-lens-charm.jpg",
    pinPosition: { top: "62%", left: "71%" },
  },
  {
    id: "glazed-waffle",
    slug: "glazed-waffle-charm",
    name: "Glazed Waffle",
    price: 599,
    image: "/images/waffle-charm-gold.jpg",
    pinPosition: { top: "24%", left: "30%" },
  },
  {
    id: "water-lily",
    slug: "water-lily-charm",
    name: "Water Lily",
    price: 749,
    image: "/images/water-lily-ribbon-charm.jpg",
    pinPosition: { top: "56%", left: "48%" },
  },
  {
    id: "key-clasp",
    slug: "constellation-key-clasp",
    name: "Compass Key",
    price: 590,
    image: "/images/constellation-key-clasp.jpg",
    pinPosition: { top: "38%", left: "46%" },
  },
];

export const LOOKBOOK_ENTRIES: LookbookEntry[] = [
  {
    id: "sanctuaire-purete",
    chapter: "Chapter I · Sanctuaire de Pureté",
    title: "The Blooming Lily Altar",
    caption:
      "Dawn light falls over satin bows, mother-of-pearl butterflies, and 18k gold-dipped charm chains resting around our radiant sanctuary centerpiece.",
    image: "/images/hero-atelier-sanctuary.jpg",
    featuredSlug: "celestial-charm-bracelet",
    aspect: "landscape",
  },
  {
    id: "midnight-constellations",
    chapter: "Chapter II · Nuit Étoilée",
    title: "Velours & Freshwater Pearls",
    caption:
      "Midnight indigo and warm champagne velvet bags hand-embroidered with golden constellations, overflowing with baroque pearls and pink satin bows.",
    image: "/images/celestial-velours-overflow.jpg",
    featuredSlug: "celestial-velours-charm-bag",
    aspect: "landscape",
  },
  {
    id: "paris-workbench",
    chapter: "Chapter III · L'Atelier Parisien",
    title: "Hand-Pinned in Small Batches",
    caption:
      "Every lobster clasp, tiny star bell, and filigree bookmark is assembled by hand at our sunlit wooden bench before receiving its champagne wax seal.",
    image: "/images/lookbook-artisan-bench.jpg",
    featuredSlug: "gilded-spine-charm",
    aspect: "landscape",
  },
  {
    id: "crystal-charm-trove",
    chapter: "Chapter IV · Le Trésor",
    title: "The Crystal Charm Bowl",
    caption:
      "Hundreds of whimsical lockets, faceted pastel gems, and heirloom brass talismans curated in cut crystal awaiting your custom bag composition.",
    image: "/images/lookbook-crystal-bowl.jpg",
    featuredSlug: "aesthetic-cookie-jar",
    aspect: "square",
  },
  {
    id: "journal-patisserie",
    chapter: "Chapter V · Douceurs Enchantées",
    title: "Waffles & Leather Journals",
    caption:
      "Clip our glazed patisserie charms onto travel notebooks, canvas totes, or keyrings for a touch of storybook sweetness everywhere you wander.",
    image: "/images/waffle-charm-journal.jpg",
    featuredSlug: "glazed-waffle-charm",
    aspect: "square",
  },
  {
    id: "lotus-dew",
    chapter: "Chapter VI · Fleurs Célestes",
    title: "Cloisonné Water Lily & Ribbon",
    caption:
      "Delicate hand-enameled lotus petals finished with golden aglets and rose satin ribbon for hair ties, purses, and keepsake boxes.",
    image: "/images/water-lily-ribbon-charm.jpg",
    featuredSlug: "water-lily-charm",
    aspect: "square",
  },
];

export const COMPANION_SLUGS = [
  "lumiere-pearl-extender",
  "constellation-key-clasp",
  "aesthetic-cookie-jar",
  "glazed-waffle-charm",
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

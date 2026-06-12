// Demo "AI" description generator.
// In production this would call the Anthropic / OpenAI API server-side.
// In demo mode we pick a template family based on emoji/keyword cues
// and slot in the product's name to produce believable copy.

type Family =
  | "drink"
  | "coffee"
  | "dessert"
  | "bakery"
  | "fashion"
  | "plant"
  | "beauty"
  | "tech"
  | "candle"
  | "art"
  | "snack"
  | "generic";

const EMOJI_HINTS: Record<string, Family> = {
  "☕": "coffee",
  "🍵": "drink",
  "🧋": "drink",
  "🍹": "drink",
  "🥤": "drink",
  "🍪": "bakery",
  "🥐": "bakery",
  "🧁": "bakery",
  "🍰": "dessert",
  "🍩": "dessert",
  "🍫": "dessert",
  "🍓": "snack",
  "🍋": "snack",
  "🥯": "bakery",
  "👕": "fashion",
  "👗": "fashion",
  "👜": "fashion",
  "👟": "fashion",
  "🌿": "plant",
  "🪴": "plant",
  "🌸": "plant",
  "🧴": "beauty",
  "💄": "beauty",
  "🕯️": "candle",
  "🖼️": "art",
  "🎨": "art",
  "💻": "tech",
  "📱": "tech",
  "🎧": "tech",
  "📦": "generic",
};

const KEYWORD_HINTS: Array<[RegExp, Family]> = [
  [/(latte|matcha|cold brew|brew|coffee|espresso|americano)/i, "coffee"],
  [/(juice|smoothie|tea|kombucha|spritz|tonic|cocktail|sparkling)/i, "drink"],
  [/(cookie|croissant|bagel|loaf|sourdough|brioche|pastry)/i, "bakery"],
  [/(cake|tart|brownie|mochi|tiramisu|tres leches|cheesecake)/i, "dessert"],
  [/(t-?shirt|tee|hoodie|dress|jeans|trouser|coat|sneaker|boots?)/i, "fashion"],
  [/(plant|monstera|pothos|cactus|succulent|fern|fiddle)/i, "plant"],
  [/(serum|cleanser|cream|moisturizer|toner|balm|lip)/i, "beauty"],
  [/(candle|wax|fragrance)/i, "candle"],
  [/(print|poster|painting|sticker|sketch|illustration)/i, "art"],
  [/(headphones?|earbuds?|charger|cable|case|stand)/i, "tech"],
  [/(chocolate|caramel|honey|toffee|fudge)/i, "snack"],
];

function detectFamily(name: string, emoji?: string): Family {
  if (emoji && EMOJI_HINTS[emoji]) return EMOJI_HINTS[emoji];
  for (const [re, fam] of KEYWORD_HINTS) if (re.test(name)) return fam;
  return "generic";
}

const TEMPLATES: Record<Family, ((name: string) => string)[]> = {
  coffee: [
    (n) => `${n} is roasted in small batches and pulled to order. Expect a glossy crema, a clean finish, and the kind of depth that turns one cup into two.`,
    (n) => `A meticulous ${n.toLowerCase()} — single-origin beans, slow extraction, and zero shortcuts. Pairs well with quiet mornings and busy afternoons.`,
  ],
  drink: [
    (n) => `Cold-pressed, never overdone. ${n} is balanced, refreshing, and made the same day it's served. Glass over plastic, every time.`,
    (n) => `${n} hits the sweet spot between bright and grounded. A go-to for hot days, slow weekends, and anyone who's done with bland.`,
  ],
  dessert: [
    (n) => `${n} is the dessert you'll think about all week. Layered just right, finished by hand, and small enough to feel like a treat — big enough to share (if you must).`,
    (n) => `Buttery, balanced, and built to impress. ${n} is the kind of thing that makes guests pause mid-sentence. We approve of that energy.`,
  ],
  bakery: [
    (n) => `Fresh out the oven before lunch. ${n} is hand-shaped, slow-proofed, and finished with a crust that crackles the moment you tear it open.`,
    (n) => `Made the way your grandma's friend's grandma made them — only better, because we cheat with great butter. ${n} disappears fast. Order accordingly.`,
  ],
  fashion: [
    (n) => `${n} is built to live in. Heavy-weight fabric, considered fit, neutral palette — pieces that quietly outlast the trends they ignore.`,
    (n) => `A staple, done properly. ${n} is cut from premium fabric, finished with reinforced seams, and designed to look better after a hundred washes.`,
  ],
  plant: [
    (n) => `${n} arrives healthy, hydrated, and ready to vibe in your window. Easy to care for, hard to kill, and known to brighten any corner.`,
    (n) => `Grown slow, shipped happy. ${n} ships in a nursery-grade pot with care instructions and a no-drama guarantee.`,
  ],
  beauty: [
    (n) => `${n} is formulated with skin-loving actives and nothing extra. Lightweight, fragrance-free, and made to fit into any routine without crowding it.`,
    (n) => `A clean, well-tested go-to. ${n} layers cleanly under makeup, plays well with retinol, and never overdoes the glow. Just enough.`,
  ],
  tech: [
    (n) => `${n} does one thing and does it brilliantly. Premium materials, refined controls, and the kind of build quality that survives the daily carry.`,
    (n) => `Designed to disappear into your day. ${n} pairs in seconds, lasts all week, and looks better than it has any right to.`,
  ],
  candle: [
    (n) => `${n} burns clean for 50+ hours with a soy-coconut blend and a cotton wick. The scent throw is generous but never overwhelming — the way candles should be.`,
    (n) => `Hand-poured in small batches, ${n} layers warm notes you'll smell long after the flame's out. Comes in a vessel made to keep when the wax is gone.`,
  ],
  art: [
    (n) => `${n} is printed on heavyweight archival stock with rich, fade-resistant pigment. Ships flat, frames easy, looks unreal in person.`,
    (n) => `Limited run, hand-numbered. ${n} is the piece that makes everyone ask where it's from. Honest answer: right here.`,
  ],
  snack: [
    (n) => `${n} is the small joy that fixes a long day. Real ingredients, no shortcuts, just the kind of bite that makes you reach for another.`,
    (n) => `Sweet, salty, ridiculous — pick all three. ${n} is the snack you tell your friends about and then refuse to share.`,
  ],
  generic: [
    (n) => `${n} is made with care, finished by hand, and ready to ship. The kind of thing you didn't know you needed until you held one.`,
    (n) => `Designed with intention, built to last. ${n} is a quiet upgrade you'll feel every day.`,
  ],
};

const HOOKS = [
  "✨",
  "Hand-finished. Worth the wait.",
  "Small batch, big personality.",
  "A genuine fan favorite.",
  "Limited drop — restocks aren't guaranteed.",
];

export function composeDescription(name: string, emoji?: string): string {
  const family = detectFamily(name, emoji);
  const pool = TEMPLATES[family];
  const main = pool[Math.floor(Math.random() * pool.length)](name);
  const hook = HOOKS[Math.floor(Math.random() * HOOKS.length)];
  return `${main}\n\n${hook}`;
}

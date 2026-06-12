export type DemoMessage = {
  id: string;
  fromCustomer: boolean;
  body: string;
  at: string;
};

export type DemoConversation = {
  id: string;
  customerName: string;
  customerPhone: string;
  channel: "whatsapp" | "telegram" | "instagram" | "tiktok" | "facebook";
  lastAt: string;
  unread: number;
  messages: DemoMessage[];
};

export const demoConversations: DemoConversation[] = [
  {
    id: "c1",
    customerName: "Mia Tran",
    customerPhone: "+15554567890",
    channel: "whatsapp",
    lastAt: "2026-05-29T08:14:00Z",
    unread: 2,
    messages: [
      { id: "m1", fromCustomer: true, body: "Hey! Are the strawberry mochis available today?", at: "2026-05-29T08:12:00Z" },
      { id: "m2", fromCustomer: true, body: "I need 6 for a birthday this afternoon 💕", at: "2026-05-29T08:14:00Z" },
    ],
  },
  {
    id: "c2",
    customerName: "Diego Ramos",
    customerPhone: "+15559876543",
    channel: "instagram",
    lastAt: "2026-05-29T07:42:00Z",
    unread: 1,
    messages: [
      { id: "m1", fromCustomer: true, body: "Just placed order #1041 — when can I pick up?", at: "2026-05-29T07:42:00Z" },
    ],
  },
  {
    id: "c3",
    customerName: "Anna Kovač",
    customerPhone: "+15552345678",
    channel: "whatsapp",
    lastAt: "2026-05-29T06:30:00Z",
    unread: 0,
    messages: [
      { id: "m1", fromCustomer: true, body: "Loved the cold brew float yesterday! Do you do catering?", at: "2026-05-28T17:20:00Z" },
      { id: "m2", fromCustomer: false, body: "Hi Anna! 🥹 thank you! And yes we do — what's the date?", at: "2026-05-28T18:02:00Z" },
      { id: "m3", fromCustomer: true, body: "June 14th, for about 30 people", at: "2026-05-29T06:30:00Z" },
    ],
  },
  {
    id: "c4",
    customerName: "Owen Sato",
    customerPhone: "+15558765432",
    channel: "telegram",
    lastAt: "2026-05-28T22:11:00Z",
    unread: 0,
    messages: [
      { id: "m1", fromCustomer: true, body: "Box of tiramisu showed up perfectly. Tipping the courier 👌", at: "2026-05-28T22:11:00Z" },
    ],
  },
  {
    id: "c5",
    customerName: "Selin Kaya",
    customerPhone: "+15554321098",
    channel: "tiktok",
    lastAt: "2026-05-28T19:00:00Z",
    unread: 0,
    messages: [
      { id: "m1", fromCustomer: true, body: "Saw your matcha clip — do you ship to NJ?", at: "2026-05-28T18:55:00Z" },
      { id: "m2", fromCustomer: false, body: "We do! $8 flat or free over $75", at: "2026-05-28T19:00:00Z" },
    ],
  },
  {
    id: "c6",
    customerName: "Priya Shah",
    customerPhone: "+15553334444",
    channel: "facebook",
    lastAt: "2026-05-28T11:34:00Z",
    unread: 0,
    messages: [
      { id: "m1", fromCustomer: true, body: "Hi! Do the cookies have nuts?", at: "2026-05-28T11:30:00Z" },
      { id: "m2", fromCustomer: false, body: "The brown butter is nut-free; espresso has hazelnut.", at: "2026-05-28T11:34:00Z" },
    ],
  },
];

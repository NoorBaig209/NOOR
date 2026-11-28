export type Book = {
  no: string;
  title: string;
  genre: string;
  tags: string[];
  blurb: string;
  badge?: string;
  href: string;
  platform: string;
  cloth: string;
  cover?: string;
};

export const books: Book[] = [
  {
    no: "01",
    title: "Unbidden [BL]",
    genre: "BL / Dark Romance / Omegaverse",
    tags: ["Dark Romance", "Omegaverse"],
    badge: "New",
    blurb:
      "A dark, obsessive romance between a True Alpha and the Omega stepfather who raised him. Fourteen years of lies unravel when Yeon-woo returns unstoppable and Dante finally stops running.",
    href: "https://www.webnovel.com/book/36131515608958405",
    platform: "Webnovel",
    cloth: "#7a0e22",
    cover: "images/unbidden-cover.jpg",
  },
  {
    no: "02",
    title: "Marked by the Alpha Boss [BL]",
    genre: "BL / Omegaverse",
    tags: ["Omegaverse", "Office"],
    badge: "Popular",
    blurb:
      "When an omega crosses paths with a powerful alpha boss, boundaries blur and passions ignite in this intense office romance.",
    href: "https://www.webnovel.com/book/marked-by-the-alpha-boss-%5Bbl%5D_33428410408373205",
    platform: "Webnovel",
    cloth: "#16213e",
  },
  {
    no: "03",
    title: "Not Yours (BL)",
    genre: "BL / Romance",
    tags: ["Romance", "Slow Burn"],
    badge: "Hot",
    blurb:
      "A story of resistance and surrender, where two hearts fight against the inevitable pull of destiny and desire.",
    href: "https://www.webnovel.com/book/not-yours-(bl)_32127632408936905",
    platform: "Webnovel",
    cloth: "#3a1f44",
  },
  {
    no: "04",
    title: "My Model [BL]",
    genre: "BL / Drama",
    tags: ["Drama", "Fashion"],
    blurb:
      "Behind the glamour of the fashion world, a photographer and his model discover that the most beautiful shots are the ones taken by the heart.",
    href: "https://www.goodnovel.com/book/My-Model-BL_31001049601",
    platform: "Goodnovel",
    cloth: "#1e3a32",
  },
  {
    no: "05",
    title: "Dark Love (BL)",
    genre: "BL / Dark Romance",
    tags: ["Dark Romance", "Obsession"],
    badge: "Dark",
    blurb:
      "In the shadows of obsession and control, love becomes both a weapon and a salvation. A gripping tale of dangerous attraction.",
    href: "https://www.webnovel.com/book/dark-love-(bl)_33119967500275405",
    platform: "Webnovel",
    cloth: "#12101a",
  },
  {
    no: "06",
    title: "Marked by the Mafia Boss [BL]",
    genre: "BL / Mafia",
    tags: ["Mafia", "Possessive"],
    badge: "Mafia",
    blurb:
      "In the ruthless underworld, a mafia boss claims what he wants—and he wants everything. Power, danger, and forbidden love collide.",
    href: "https://www.goodnovel.com/book/Marked-by-the-Mafia-Boss-BL_31001183959",
    platform: "Goodnovel",
    cloth: "#4a1017",
  },
  {
    no: "07",
    title: "The Mafia King is Obsessed with His Alpha Doctor",
    genre: "BL / Mafia / Medical",
    tags: ["Mafia", "Medical"],
    blurb:
      "It's a problem when the most dangerous man in the city falls for the only doctor who can save him. A lethal combination of power and healing.",
    href: "https://www.webnovel.com/book/the-mafia-king-is-obsessed-with-his-alpha-doctor-it%E2%80%99s-a-problem_34742029500460105",
    platform: "Webnovel",
    cloth: "#0f2f3a",
  },
  {
    no: "08",
    title: "From Mafia to Prince [BL]",
    genre: "BL / Fantasy / Isekai",
    tags: ["Fantasy", "Isekai"],
    badge: "Fantasy",
    blurb:
      "Transported from the underworld into a royal body in a magical realm, he must navigate court intrigue, ancient magic, and an unexpected reverse harem.",
    href: "https://www.anystories.app/book/reincarnated-as-the-prince-bl/691589ee8056c3da1276ad12",
    platform: "Anystories",
    cloth: "#4a3a12",
  },
];

export type Link = { label: string; href: string; d?: string; note?: string };

export const socials: Link[] = [
  {
    label: "Webnovel",
    href: "https://www.webnovel.com/profile/4502280100",
    d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z",
    note: "5 novels · Ongoing updates",
  },
  {
    label: "Goodnovel",
    href: "https://www.goodnovel.com/author/133941576",
    d: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
    note: "2 novels · Exclusive content",
  },
  {
    label: "Anystories",
    href: "https://www.anystories.app/book/reincarnated-as-the-prince-bl/691589ee8056c3da1276ad12",
    note: "Fantasy BL · Isekai romance",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/noor._.8874/",
    d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z",
    note: "Visual stories & quotes",
  },
  {
    label: "Discord",
    href: "https://discord.com/users/noor.exe670",
    d: "M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z",
    note: "Community & direct chat",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/noorbaig2091/",
    d: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
    note: "Updates & reader community",
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Books", href: "#books" },
  { label: "Platforms", href: "#platforms" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

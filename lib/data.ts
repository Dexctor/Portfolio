export type Video = {
  id: number;
  title: string;
  client: string;
  category: "recap" | "clip";
  src?: string;
  poster?: string;
  instagram?: string;
  youtube?: string;
};

export const RECAP_VIDEOS: Video[] = [
  { id: 1, title: "Summer Festival 2024", client: "Festival de Lille", category: "recap" },
  { id: 2, title: "Écho Lyrique — Saison 1", client: "Écho Lyrique", category: "recap" },
  { id: 3, title: "Nuit Électronique", client: "Warehouse Club", category: "recap" },
  { id: 4, title: "Mariage C & T", client: "Privé", category: "recap" },
  { id: 5, title: "Corporate Day", client: "Entreprise X", category: "recap" },
  { id: 6, title: "Concert Acoustique", client: "Artiste Y", category: "recap" },
];

export type FullSetItem = {
  id: number;
  title: string;
  client: string;
  duration: string;
  youtubeUrl: string;
};

export const FULL_SETS: FullSetItem[] = [
  {
    id: 1,
    title: "Summer Festival 2024 — Main Stage",
    client: "Festival de Lille",
    duration: "45min",
    youtubeUrl: "https://youtube.com",
  },
  {
    id: 2,
    title: "Nuit Électronique — Closing Set",
    client: "Warehouse Club",
    duration: "1h12",
    youtubeUrl: "https://youtube.com",
  },
  {
    id: 3,
    title: "Écho Lyrique — Salle Pleyel",
    client: "Écho Lyrique",
    duration: "58min",
    youtubeUrl: "https://youtube.com",
  },
  {
    id: 4,
    title: "Corporate Keynote 2024",
    client: "Entreprise X",
    duration: "32min",
    youtubeUrl: "https://youtube.com",
  },
];

export const CLIP_VIDEOS: Video[] = [
  {
    id: 101,
    title: "Shadows — Clip officiel",
    client: "Artiste Y",
    category: "clip",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
  },
  {
    id: 102,
    title: "Minuit — Visualizer",
    client: "Artiste Z",
    category: "clip",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
  },
  {
    id: 103,
    title: "Sans retour",
    client: "Artiste A",
    category: "clip",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
  },
  {
    id: 104,
    title: "Brouillard",
    client: "Artiste B",
    category: "clip",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
  },
];

export type Album = {
  slug: string;
  title: string;
  count: number;
  cover?: string;
};

export const ALBUMS: Album[] = [
  { slug: "festival-lille-2024", title: "Festival de Lille 2024", count: 24 },
  { slug: "warehouse-nights", title: "Warehouse Nights", count: 32 },
  { slug: "echo-lyrique-live", title: "Écho Lyrique — Live", count: 18 },
  { slug: "backstage-2024", title: "Backstage 2024", count: 40 },
];

export type AlbumPhoto = { id: number; alt: string };

export function photosForAlbum(slug: string, count: number): AlbumPhoto[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    alt: `${slug} — photo ${i + 1}`,
  }));
}

export const CLIENTS = [
  "Festival de Lille",
  "Warehouse Club",
  "Écho Lyrique",
  "Entreprise X",
  "Studio Sonore",
  "Paris Live",
  "Nocturne",
  "La Belle Scène",
];

export const TESTIMONIALS = [
  {
    name: "Camille D.",
    context: "Écho Lyrique, programmation",
    quote:
      "Bertrand a capté exactement l'énergie de la soirée. Le recap tourne en boucle sur nos réseaux depuis un mois.",
  },
  {
    name: "Thomas R.",
    context: "Festival de Lille",
    quote:
      "Pro, discret, et le rendu est au-dessus de nos attentes. On rebooke sans hésiter sur la prochaine édition.",
  },
  {
    name: "Sofia M.",
    context: "Artiste — Clip Shadows",
    quote:
      "Le clip raconte une histoire en 2 minutes. Bertrand a compris le morceau mieux que moi.",
  },
];

export const SERVICES = [
  {
    number: "01",
    title: "Recap événementiel",
    description:
      "Captation et montage de vos événements en vidéo dynamique pour réseaux sociaux et communication.",
  },
  {
    number: "02",
    title: "Full Set & captation live",
    description:
      "Captation multicam des performances scéniques, son pro, livré monté pour YouTube et plateformes.",
  },
  {
    number: "03",
    title: "Clip musical",
    description:
      "Réalisation de clips du concept au livrable final, du tournage à l'étalonnage cinéma.",
  },
  {
    number: "04",
    title: "Photographie",
    description:
      "Reportage photo événementiel et portraits d'artistes, haute définition, retouche incluse.",
  },
];

export const siteUrl = "https://jonathanfernandezfm.com";

export const personal = {
  name: "Jonathan Fernández Mertanen",
  firstName: "Jonathan",
  lastName: "F. Mertanen",
  role: "Product engineer",
  employer: "Matrix42",
  location: "Kuopio, Finland",
  email: "jonathanfernandezfm@gmail.com",
  pitch: "I build products people actually use, and the AI-powered factory that helps me build them.",
  yearsShipping: "6+",
  seoTitle: "Jonathan F. Mertanen — Product engineer",
  seoDescription:
    "Jonathan F. Mertanen, product engineer in Kuopio, Finland. Building products, AI agent tooling and a personal software factory.",
};

export const about = {
  text: "Spanish engineer living in Finland. Gamer, motorbike rider, and someone who can't stop tweaking a UI until it feels right.",
  career: [
    { company: "Matrix42", role: "Software Engineer", current: true },
    { company: "Valannia", role: "Team Lead & Head of DevOps", current: true },
    { company: "The Cloud Gate", role: "Full Stack Developer", current: false },
  ],
};

/** "What I do": things that show how I work, not a list of skills. */
export const abilities = [
  {
    key: "Q",
    title: "Software factory",
    text: "My own pipeline of AI agents that plan, code and review.",
  },
  {
    key: "E",
    title: "Custom T3 fork",
    text: "An agent harness tuned to how I work every day.",
  },
  {
    key: "R",
    title: "Tool hunter",
    text: "I try new tools early and keep only what earns its place.",
  },
];

/**
 * Project media lives in /public/media/projects/.
 * - video: short muted loop of the product (mp4/webm). Add a poster image for the first frame.
 * - image: screenshot of the product.
 * Without media the card shows a "demo coming soon" placeholder.
 */
export type ProjectMedia =
  | { type: "video"; src: string; poster?: string }
  | { type: "image"; src: string; alt: string };

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  status: "live" | "offline";
  url?: string;
  /** Fallback colors for the card when there is no media yet. */
  colors: [string, string, string];
  media?: ProjectMedia;
};

export const projects: Project[] = [
  {
    slug: "pledgy",
    title: "Pledgy",
    tagline: "Patreon content delivery",
    description:
      "Lets creators deliver digital content to their patrons automatically, based on their Patreon subscription tier.",
    status: "live",
    url: "https://pledgy.app",
    colors: ["#ff7a1a", "#7a1aff", "#1a9fff"],
  },
  {
    slug: "s3client",
    title: "S3Client",
    tagline: "Drive-like S3 client",
    description:
      "A Google Drive-like interface for any S3-compatible storage: browse buckets, upload, download and organise files.",
    status: "offline",
    colors: ["#1affb2", "#1a4dff", "#0b0c14"],
  },
  {
    slug: "gta-rp",
    title: "GTA V RP",
    tagline: "In-game React UI",
    description:
      "Private roleplay server for one of the biggest Spanish GTA V communities, with a React UI rendered inside the game.",
    status: "offline",
    colors: ["#ffd51a", "#ff1a5e", "#2a0b2a"],
  },
  {
    slug: "bastet",
    title: "Bastet",
    tagline: "Themed landing page",
    description: "Egyptian-themed landing page for a 3D sculpt creator on Patreon.",
    status: "live",
    url: "https://bastetfigures.com",
    colors: ["#c9a24a", "#3a2a05", "#c9a24a"],
  },
  {
    slug: "plenion",
    title: "Plenion",
    tagline: "Cloud SaaS platform",
    description:
      "SaaS platform that brings Microsoft and Google cloud features into Plenion systems, with a customer web portal.",
    status: "offline",
    colors: ["#1a6bff", "#0b1a3a", "#4dd2ff"],
  },
  {
    slug: "bedroom-radio",
    title: "Bedroom Radio",
    tagline: "Music for emerging artists",
    description: "Music platform that gives visibility to emerging Hispanic artists, with playlist streaming.",
    status: "live",
    url: "https://bedroom-radio.vercel.app/",
    colors: ["#ff4d8d", "#2a0b2a", "#ffb34d"],
  },
  {
    slug: "amai-takahashi",
    title: "Amai Takahashi",
    tagline: "3D sculptor portfolio",
    description: "Portfolio for a 3D digital sculptor, showcasing designs made for 3D printing.",
    status: "live",
    url: "https://amaitakahashi.com",
    colors: ["#b38cff", "#1b1640", "#ff8cd9"],
  },
];

/** "Now building": work in progress. Progress is a rough 0-100 feeling, not a metric. */
export const nowBuilding = [
  {
    title: "Software factory",
    label: "In progress",
    text: "Agents that take a request from idea to reviewed pull request.",
    progress: 60,
  },
  {
    title: "T3 fork",
    label: "Daily driver",
    text: "My own harness for running and orchestrating coding agents.",
    progress: 80,
  },
];

export const socials = [
  { name: "GitHub", url: "https://github.com/jonathanfernandezfm" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/jonathanfernandezfm/" },
  { name: "X", url: "https://twitter.com/JonathanFdezM" },
  { name: "Instagram", url: "https://www.instagram.com/jonathanfdez_poak/" },
];

export const sections = [
  { id: "home", label: "Home", short: "Home" },
  { id: "who", label: "Who I am", short: "Me" },
  { id: "do", label: "What I do", short: "Do" },
  { id: "built", label: "What I've built", short: "Built" },
  { id: "now", label: "Now building", short: "Now" },
  { id: "contact", label: "Contact", short: "Contact" },
] as const;

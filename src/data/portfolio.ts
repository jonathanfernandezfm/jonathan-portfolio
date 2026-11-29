export const siteUrl = "https://jonathanfernandezfm.com";

export const personal = {
  name: "Jonathan Fernández Mertanen",
  firstName: "Jonathan",
  lastName: "F. Mertanen",
  role: "AI-native product engineer",
  employer: "Matrix42",
  email: "jonathanfernandezfm@gmail.com",
  pitch: "I build web products from the first idea to production, and lately the AI tooling that helps me build them faster.",
  /** First year of professional software work; the home page derives the years from it. */
  buildingSince: 2019,
  /** Other spellings people search for; listed in the Person schema. */
  alternateNames: ["Jonathan F. Mertanen", "Jonathan Fernandez Mertanen", "Jonathan Fernandez", "jonathanfernandezfm"],
  xHandle: "@JonathanFdezM",
  seoTitle: "Jonathan Fernández Mertanen | AI-native product engineer",
  seoDescription:
    "Full-stack TypeScript engineer who ships web products from idea to production: SaaS, online stores, landing pages and AI agent tooling. Open to freelance projects.",
};

export const about = {
  paragraphs: [
    "I've been building web products for over seven years: mostly TypeScript and React on the frontend, Node.js, Java and PostgreSQL on the backend, and the cloud and CI/CD setup needed to ship fast.",
    "What I enjoy most is owning a problem from start to finish. Understand what people actually need, build it, put it in production, and then check whether it really helped. I also work well under pressure: a tight deadline or a problem in production is often where I do my best work.",
    "Outside work I play video games, ride my motorbike, and keep tweaking UIs until they feel right.",
  ],
  career: [
    {
      company: "Matrix42",
      role: "Senior full-stack & AI-native engineer",
      period: "2022 – now",
      current: true,
      text: [
        "I was one of the main developers on a big redesign of the product UI, a component-based TypeScript single-page app, from the architecture to production. I worked with the design team on the specs and checked the result with usage data and customer feedback.",
        "Today I'm one of the people who know that UI best, and the person the team comes to with questions about it.",
        "I also maintain and extend core backend and frontend systems as more customers come in.",
      ],
    },
    {
      company: "Valannia",
      role: "Team lead & head of infrastructure",
      period: "2024 – now, side project",
      current: true,
      text: [
        "I built the CI/CD pipeline from scratch: a release went from about an hour to 5–10 minutes, so we ship several times a day instead of once a week. I also designed and built the web app and led the team working on it and on an internal SDK.",
        "These days my role has moved more towards consulting and DevOps: advising on technical decisions and keeping the infrastructure and delivery running smoothly.",
      ],
    },
    {
      company: "Freelance",
      role: "Full-stack & AI-native consultant",
      period: "2024 – now",
      current: true,
      text: [
        "Websites, landing pages and online stores, built and running in production. I work directly with the client, agree on the scope together and ship without a project manager in between. Most of my clients came back for more work.",
      ],
    },
    {
      company: "Bulkamancer",
      role: "AI-native product engineer, 3D figure studio",
      period: "2026 – now, freelance",
      current: true,
      text: [
        "Bulkamancer releases new 3D figure files every month for its subscribers. I built the web app that delivers them, bringing Patreon, Boosty, MyMiniFactory and Cults3D together in one place.",
        "Behind the site, where subscribers browse their library and upcoming releases, there's a system to manage and announce releases, an entitlement engine that decides what each subscriber can download, and a large admin panel for the library, releases and background workers. I also built a painting contest run end to end by a Discord bot, and the infrastructure on Cloudflare with staging, production and email, plus Dokploy for the admin panel.",
      ],
    },
    {
      company: "The Cloud Gate",
      role: "Full-stack engineer, cloud integration",
      period: "2019 – 2022",
      current: false,
      summary: "Cloud integrations for an enterprise client that were later sold as a product add-on.",
      text: [
        "I replaced a Belgian enterprise client's manual data processes with automated integrations across Google Cloud and Microsoft Azure. It worked well enough that it was later sold as a product add-on.",
        "I also built a self-service portal for their customers.",
      ],
    },
  ],
  education: "Computer Science Engineering, University of Granada (2014 – 2020)",
};

/** "What I do": things that show how I work, not a list of skills. */
export type Ability = {
  title: string;
  text: string;
  /** Short status for things I'm actively building, shown next to the title. */
  label?: string;
  link?: { label: string; url: string };
};

export const abilities: Ability[] = [
  {
    title: "Software factory",
    label: "In progress",
    text: "I'm building a set of AI agents that take a request from the idea to a reviewed pull request. I use it on my own projects every day, and the goal is that I only step in where my judgement matters.",
  },
  {
    title: "My own T3 fork",
    label: "Using it daily",
    text: "Merge is my fork of T3, the app I use to run coding agents. It takes a task from a written spec to a ready-to-review pull request, with agents planning, coding and checking the work along the way.",
    link: { label: "View on GitHub", url: "https://github.com/jonathanfernandezfm/merge" },
  },
  {
    title: "Agent fleet",
    label: "Using it daily",
    text: "My own personal agent fleet, deployed to every cloud VM I use for development, so the same setup is ready wherever I work.",
  },
  {
    title: "AI for business",
    text: "I explore where AI actually pays off in a business: which processes it can take over, where it saves real time, and where it's just hype. Then I build the parts that make sense.",
  },
  {
    title: "Products that make life easier",
    text: "I build apps and systems that remove friction, whether that's streamlining how a business runs or making a product nicer for the people who use it.",
  },
  {
    title: "Riding the AI wave",
    text: "AI tooling changes every week, and I like being early. I put new models and tools to work on real projects, keep what earns its place and drop what doesn't.",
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
  /** Extra facts shown only in the project dialog: role, stack, results. */
  details?: string[];
};

export const projects: Project[] = [
  {
    slug: "bulkamancer",
    title: "Bulkamancer",
    tagline: "3D figure library",
    description:
      "Monthly 3D figure releases for subscribers from Patreon, Boosty, MyMiniFactory and Cults3D, all in one library, with an admin panel and a Discord-run painting contest.",
    status: "live",
    url: "https://bulkamancer.com",
    colors: ["#8cff1a", "#14200b", "#ff1a8c"],
    media: { type: "video", src: "/media/projects/bulkamancer.mp4", poster: "/media/projects/bulkamancer.jpg" },
    details: [
      "Entitlement engine that decides what each subscriber can download",
      "Painting contest run end to end by a Discord bot",
      "Infrastructure on Cloudflare with staging, production and email",
    ],
  },
  {
    slug: "detail-apex",
    title: "Detail Apex",
    tagline: "Car detailing landing page",
    description: "Landing page for a car detailing company from Kuopio.",
    status: "live",
    url: "https://detailapex.fi",
    colors: ["#e8e8e8", "#101010", "#ff3b1a"],
    media: { type: "video", src: "/media/projects/detail-apex.mp4", poster: "/media/projects/detail-apex.jpg" },
  },
  {
    slug: "el-barril",
    title: "El Barril",
    tagline: "Tapas bar website",
    description:
      "Website for a Spanish tapas and wine bar in Kuopio, in Finnish, English and Spanish, built for local search.",
    status: "live",
    url: "https://elbarril.fi",
    colors: ["#b3261e", "#2a0b05", "#e8b04a"],
    media: {
      type: "video",
      src: "/media/projects/elbarril.mp4",
      poster: "/media/projects/elbarril.jpg",
    },
  },
  {
    slug: "valannia",
    title: "Valannia",
    tagline: "Web game platform",
    description:
      "Web app and infrastructure for an online strategy game: I designed and built the app, led the team and set up a CI/CD pipeline that ships several times a day.",
    status: "live",
    colors: ["#4a1aff", "#0b0b2a", "#ffd51a"],
    media: { type: "video", src: "/media/projects/valannia.mp4", poster: "/media/projects/valannia.jpg" },
    details: [
      "Led the team building the web app and an internal SDK",
      "Releases went from about an hour to 5–10 minutes",
    ],
  },
  {
    slug: "avaworld",
    title: "Avaworld",
    tagline: "Albion Online companion",
    description:
      "Windows second-screen companion for Albion Online: when you enter an Avalonian Road, it shows that road's map, exits, chests and resources within about a second.",
    status: "live",
    url: "https://github.com/jonathanfernandezfm/avaworld-releases/releases/latest",
    colors: ["#1ab2ff", "#0b1a2a", "#ffb31a"],
    media: { type: "video", src: "/media/projects/avaworld.mp4", poster: "/media/projects/avaworld.jpg" },
  },
  {
    slug: "merge",
    title: "Merge",
    tagline: "My own T3 fork",
    description:
      "Desktop, web and mobile app to run the coding agents I already pay for, from a written spec to a ready-to-review pull request.",
    status: "live",
    url: "https://github.com/jonathanfernandezfm/merge",
    colors: ["#ff1a5e", "#1a0b14", "#1affd5"],
    media: {
      type: "image",
      src: "/media/projects/merge.webp",
      alt: "A Merge thread showing a finished agent turn with its steps and changed files, next to the thread sidebar",
    },
    details: ["Agents plan, code and check the work along the way", "I use it every day to build my own projects"],
  },
  {
    slug: "amai-takahashi",
    title: "Amai Takahashi",
    tagline: "3D sculptor portfolio",
    description: "Portfolio for a 3D digital sculptor, showcasing designs made for 3D printing.",
    status: "live",
    url: "https://amaitakahashi.com",
    colors: ["#b38cff", "#1b1640", "#ff8cd9"],
    media: {
      type: "video",
      src: "/media/projects/amai-takahashi.mp4",
      poster: "/media/projects/amai-takahashi.jpg",
    },
  },
  {
    slug: "s3dock",
    title: "S3Dock",
    tagline: "Drive-like S3 client",
    description:
      "A Google Drive-like interface for any S3-compatible storage: browse buckets, upload, download and organise files.",
    status: "live",
    url: "https://s3dock.com",
    colors: ["#1affb2", "#1a4dff", "#0b0c14"],
    media: {
      type: "video",
      src: "/media/projects/s3dock.mp4",
      poster: "/media/projects/s3dock.jpg",
    },
  },
  {
    slug: "pledgy",
    title: "Pledgy",
    tagline: "Patreon content delivery",
    description:
      "Lets creators deliver digital content to their patrons automatically, based on their Patreon subscription tier.",
    status: "offline",
    colors: ["#ff7a1a", "#7a1aff", "#1a9fff"],
    media: { type: "video", src: "/media/projects/pledgy.mp4", poster: "/media/projects/pledgy.jpg" },
  },
  {
    slug: "bastet",
    title: "Bastet",
    tagline: "Themed landing page",
    description: "Egyptian-themed landing page for a 3D sculpt creator on Patreon.",
    status: "offline",
    colors: ["#c9a24a", "#3a2a05", "#c9a24a"],
    media: {
      type: "video",
      src: "/media/projects/bastet.mp4",
      poster: "/media/projects/bastet.jpg",
    },
  },
  {
    slug: "bedroom-radio",
    title: "Bedroom Radio",
    tagline: "Music for emerging artists",
    description: "Music platform that gives visibility to emerging Hispanic artists, with playlist streaming.",
    status: "offline",
    colors: ["#ff4d8d", "#2a0b2a", "#ffb34d"],
    media: {
      type: "video",
      src: "/media/projects/bedroom-radio.mp4",
      poster: "/media/projects/bedroom-radio.jpg",
    },
  },
  {
    slug: "gta-rp",
    title: "GTA V RP",
    tagline: "In-game React UI",
    description:
      "Private roleplay server for one of the biggest Spanish GTA V communities, with a React UI rendered inside the game.",
    status: "offline",
    colors: ["#ffd51a", "#ff1a5e", "#2a0b2a"],
    media: {
      type: "image",
      src: "/media/projects/gta-rp.webp",
      alt: "In-game inventory UI showing trunk, backpack and pocket grids with a use, give and drop menu over a GTA V street",
    },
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
  { id: "contact", label: "Contact", short: "Contact" },
] as const;

import { AUTHORITATIVE_PROFILE, CASE_STUDIES } from "./portfolioData";
import dimensions from "./imageDimensions.json";

export const profile = AUTHORITATIVE_PROFILE;
export const workPeriod = profile.experience.dates;
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const publicPath = (path: string) => `${basePath}${path}`;

export const categories = [
  "Social", "Email & WhatsApp", "Motion", "Print", "Stationery", "Digital",
] as const;
export type Category = (typeof categories)[number];

type ImageSource = {
  webp: string;
  alt: string;
  title: string;
  format: string;
  authorship?: string;
};

export type Artwork = {
  id: string;
  brand: string;
  project: string;
  title: string;
  category: Category;
  format: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  authorship?: string;
  video?: string;
  videoDescription?: string;
};

function makeArtwork(project: string, category: Category, source: ImageSource): Artwork {
  const size = dimensions[source.webp as keyof typeof dimensions];
  if (!size) throw new Error(`Missing image dimensions for ${source.webp}`);
  return {
    id: source.webp.split("/").at(-1)!.replace(".webp", ""),
    brand: CASE_STUDIES[project].brand,
    project,
    title: source.title,
    category,
    format: source.format,
    src: source.webp,
    alt: source.alt,
    width: size[0],
    height: size[1],
    authorship: source.authorship,
  };
}

const briefs = {
  trevoc: {
    kicker: "Campaign design · Panoramic social",
    tagline: "A real estate campaign framed like a film.",
    description: "Panoramic social designs and streaming-inspired teasers for a residential launch in Gurugram.",
    role: "Campaign layouts, panoramic social grids, and teaser creative",
    brief: "Give a residential launch a distinct visual identity across social covers and digital teasers.",
    approach: "The Art of Stillness uses wide compositions, quiet photography, and serif type. The teaser series switches to bold, streaming-inspired headlines while keeping the composition restrained.",
    application: "Compare the long-form social compositions with the teaser cards to see how the same campaign adapts to two different ways of getting attention.",
    comparison: { title: "Quiet imagery and bold teasers", images: ["trevoc_support_01", "trevoc_support_04"] },
    layout: "panorama",
    accent: "#e6bd8f",
    accentLight: "#77522e",
    cover: "The Art of Stillness",
    coverFormat: "Panoramic social grid",
    coverCategory: "Social",
    productionSize: "8,191 × 3,413 px",
    imageCategories: ["Social", "Social", "Social", "Social", "Social", "Social", "Social"],
  },
  kreeva: {
    kicker: "Print · Stationery · Social",
    tagline: "A visual language that carries from screen to paper.",
    description: "Crimson, foil, and editorial typography across a social story and printed stationery.",
    role: "Editorial layouts, email creative, and printed stationery",
    brief: "Create a visual connection between a friendship-themed social story and corporate stationery.",
    approach: "Crimson textures, gold rules, and serif type give both formats a shared character. On stationery, folds and edges become part of the composition.",
    application: "View the envelope and the homeowner congratulations card together for a closer look at the layout and finishing details.",
    comparison: { title: "One motif across two print pieces", images: ["kreeva_envelope_01", "kreeva_card_01"] },
    layout: "print",
    accent: "#ed9a9d",
    accentLight: "#903f50",
    cover: "Friendship Day campaign cover",
    coverFormat: "Social story",
    coverCategory: "Social",
    imageCategories: ["Email & WhatsApp", "Stationery", "Stationery", "Stationery", "Social", "Social"],
  },
  "elevate-vanya": {
    kicker: "Large-format print · Motion",
    tagline: "From roadside scale to the phone screen.",
    description: "Outdoor layouts, exhibition standees, social creative, and reels for a property campaign.",
    role: "Print layouts, exhibition collateral, and campaign adaptations",
    brief: "Apply the campaign to outdoor signage, on-site displays, and digital formats with different viewing distances.",
    approach: "The outdoor and exhibition layouts give the main message space and contrast. Digital versions use more of the image and pacing to tell the story on smaller screens.",
    application: "The exhibition standees, editorial banner, and reels show how the same brand can work across physical and digital formats.",
    comparison: { title: "From a standee to a social tile", images: ["elevate-vanya_support_01", "elevate-vanya_support_02"] },
    layout: "print",
    accent: "#f1ad79",
    accentLight: "#88462d",
    cover: "Long Shadow · No Hurry · Soft Lamp",
    coverFormat: "Three-panel social grid",
    coverCategory: "Social",
    imageCategories: ["Print", "Social", "Digital"],
  },
  "indus-valley": {
    kicker: "Information design · Digital campaigns",
    tagline: "One brand, two kinds of story.",
    description: "Scenic social creative alongside email layouts that explain routes, infrastructure, and investment information.",
    role: "Email layouts, infrastructure infographics, and multi-tile social grids",
    brief: "Show what Himalayan cottage living feels like while making regional infrastructure updates easy to understand.",
    approach: "Landscape-led compositions carry the property story. The editorial layouts use maps, callouts, and a clear reading order to make more detailed information easier to scan.",
    application: "Compare the landscape campaign with the map and email pieces to see the change in hierarchy.",
    comparison: { title: "Two ways to present infrastructure", images: ["indus-valley_support_01", "indus-valley_support_02"] },
    layout: "editorial",
    accent: "#ddcf93",
    accentLight: "#645522",
    cover: "Himalayan Hill Cottages",
    coverFormat: "Panoramic social grid",
    coverCategory: "Social",
    imageCategories: ["Email & WhatsApp", "Digital", "Email & WhatsApp"],
  },
  soul: {
    kicker: "Panoramic social · Email design",
    tagline: "Bring the forest into the frame.",
    description: "A continuous forest panorama, email designs, and partner collateral for an eco-luxury development.",
    role: "Panoramic social layouts, email creative, and partner collateral",
    brief: "Carry the feel of the forest into residential marketing and communications for channel partners.",
    approach: "A wide, continuous image anchors the campaign. Deep greens and fine warm-toned rules connect it to the smaller layouts.",
    application: "See how the panorama’s visual language carries through to customer emails and the more information-led partner creative.",
    comparison: { title: "One campaign for two audiences", images: ["soul_edm_01", "soul_cp_01"] },
    layout: "panorama",
    accent: "#b7cd9d",
    accentLight: "#40583a",
    cover: "Forest living panorama",
    coverFormat: "Panoramic social grid",
    coverCategory: "Social",
    productionSize: "12,960 × 5,400 px",
    imageCategories: ["Email & WhatsApp", "Digital", "Email & WhatsApp", "Social"],
  },
} satisfies Record<string, {
  kicker: string; tagline: string; description: string; role: string;
  brief: string; approach: string; application: string;
  comparison: { title: string; images: string[] };
  layout: "print" | "editorial" | "panorama"; accent: string; accentLight: string;
  cover: string; coverFormat: string; coverCategory: Category;
  productionSize?: string; imageCategories: Category[];
}>;

const motionProject = "elevate-vanya";
export const motion = [
  {
    id: "elevate-campaign",
    title: "Elevate Vanya campaign reel",
    alt: "Still from an Elevate Vanya campaign reel",
    src: "/motion/elevate-campaign.webp",
    video: "/motion/elevate-campaign.mp4",
    videoDescription: "A mountain valley gives way to a clock, quiet interiors, and a view of the residences. Short lines of text contrast life ruled by the clock with a slower pace, then the Elevate Vanya mark closes the reel.",
  },
  {
    id: "elevate-janmashtami",
    title: "Elevate Vanya Janmashtami reel",
    alt: "Still from an Elevate Vanya Janmashtami campaign reel",
    src: "/motion/elevate-janmashtami.webp",
    video: "/motion/elevate-janmashtami.mp4",
    videoDescription: "The reel introduces Janmashtami as Krishna’s birth, then uses illustrated scenes and short lines of text to depict his life and teachings. A festive greeting and Elevate logo close the reel.",
  },
].map((item): Artwork => {
  const [width, height] = dimensions[item.src as keyof typeof dimensions];
  return {
    ...item, width, height, brand: CASE_STUDIES[motionProject].brand,
    project: motionProject, category: "Motion", format: "Campaign reel",
  };
});

const alternateThumbnails: Record<string, string> = {
  trevoc: "trevoc_support_04",
  kreeva: "kreeva_envelope_01",
  "elevate-vanya": "elevate-vanya_blog_01",
};

export const projects = Object.entries(briefs).map(([slug, brief]) => {
  const project = CASE_STUDIES[slug];
  const cover = makeArtwork(slug, brief.coverCategory, {
    ...project.heroImage, title: brief.cover, format: brief.coverFormat,
  });
  const pieces = project.supportingImages.map((piece, index) =>
    makeArtwork(slug, brief.imageCategories[index], piece));
  if (slug === "trevoc") {
    pieces.splice(5, 0, makeArtwork(slug, "Social", {
      webp: "/work/trevoc/trevoc_support_06.webp",
      alt: "Brochures Are Retiring portrait graphic showing a brochure in an apartment interior",
      title: "Brochures Are Retiring · Portrait",
      format: "Campaign teaser",
    }));
  }
  if (slug === "elevate-vanya") {
    pieces.unshift(makeArtwork(slug, "Print", {
      webp: "/work/elevate-vanya/elevate-vanya_support_01.webp",
      alt: "Elevate Vanya exhibition standee with a sunset render and three property highlights",
      title: "Exhibition standee · Sunset exterior",
      format: "Large-format print",
    }));
  }
  const gallery = [cover, ...pieces];
  const thumbnail = pieces.find((piece) => piece.id === alternateThumbnails[slug]) ?? cover;
  return {
    ...brief, slug, brand: project.brand, cover, gallery, thumbnail,
    motion: motion.filter((piece) => piece.project === slug),
    productionSize: "productionSize" in brief ? brief.productionSize : undefined,
  };
});

export const archive = [...projects.flatMap((project) => project.gallery), ...motion];
export type PortfolioProject = (typeof projects)[number];

export const artworkNotes: Record<string, string> = {
  trevoc_hero_01: "The headline stays in open sky, leaving the horizon and pool uninterrupted across the wide grid.",
  trevoc_support_01: "The terrace rail leads the eye across the wide frame. The title sits over the distant skyline.",
  trevoc_support_04: "A streaming-style frame makes the campaign headline read like the title of a show.",
  kreeva_hero_01: "The cover pairs a fine gold wordmark with a line drawing, a treatment that carries through the social series.",
  kreeva_envelope_01: "On the envelope, the gold mark works as both a wordmark and an oversized graphic at the edge.",
  kreeva_card_01: "A large ornament frames the message, with the smaller text kept away from the fold.",
  "indus-valley_hero_01": "A continuous landscape connects the tiles, with short lines of copy spaced across the composition.",
  "indus-valley_support_01": "The email uses a short headline and a highlighted route to lead readers into the story.",
  "indus-valley_support_02": "A bright route and a central location pin give the map a clear point of entry.",
  "elevate-vanya_support_01": "The large headline reads from a distance. The three-image row and contact line give people more to read up close.",
  "elevate-vanya_support_02": "The social tile keeps a single interior detail and one short line, which makes sense on a small screen.",
  "elevate-vanya_hero_01": "The same room carries across three panels, each with its own small headline and focal point.",
  soul_hero_01: "The uninterrupted landscape connects the tiles. The headline and campaign copy sit at opposite ends to keep the architecture visible.",
  soul_edm_01: "The customer email opens with a full-height scene and sets the offer apart near the bottom.",
  soul_cp_01: "The partner version brings the headline and offer forward while keeping the landscape as a visual link to the residential campaign.",
};

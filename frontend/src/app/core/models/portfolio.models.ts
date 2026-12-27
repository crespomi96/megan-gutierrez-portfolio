/**
 * Data models for Megan Gutierrez's portfolio website.
 *
 * Each interface below represents one building block of content that travels
 * from `portfolio.data.ts` into the site's pages (Home, About, Work, Skills,
 * and Contact). Keeping these shapes in one place ensures every screen reads
 * consistent, predictable fields.
 */

/** Standard display aspect ratios for vertical reels and social graphics. */
export type MediaAspectRatio = '9:16' | '4:5' | '1:1' | '16:9';

/** Brand color palette shared across editorial light and dark sections. */
export interface BrandColors {
  cream: string;
  burgundy: string;
  dustyBlue: string;
  powderBlue: string;
  warmTan: string;
  warmGold: string;
  deepMaroon: string;
  oliveInk: string;
  primaPink: string;
  primaSoftPink: string;
  goddardIndigo: string;
  allBreedCrimson: string;
  theaterDark: string;
  theaterSurface: string;
}

/** Core identity and brand details for the portfolio owner. */
export interface PortfolioProfile {
  name: string;
  role: string;
  tagline: string;
  location: string;
  school: string;
  graduationNote: string;
  email: string;
  brandColors: BrandColors;
}

/** Single proof point shown in the Home hero highlights bar. */
export interface ProofHighlight {
  value: string;
  label: string;
  context: string;
}

/** Opening banner copy, calls to action, and social proof shown on the Home page. */
export interface HeroContent {
  eyebrow: string;
  headline: string;
  subheadline: string;
  primaryCtaLabel: string;
  primaryCtaRoute: string;
  secondaryCtaLabel: string;
  secondaryCtaRoute: string;
  targetIndustries: string[];
  proofHighlights: ProofHighlight[];
}

/** Portrait, bio paragraphs, and industry focus displayed on the About page. */
export interface AboutContent {
  heading: string;
  portraitPath: string;
  portraitAlt: string;
  paragraphs: string[];
  industries: string[];
  ctaLabel: string;
  ctaRoute: string;
}

/** Performance number attached to a client spotlight (for example, Views or Likes). */
export interface ClientMetric {
  value: string;
  label: string;
}

/** Short-form vertical video item displayed inside a client spotlight on the Work page. */
export interface ReelItem {
  id: string;
  title: string;
  caption: string;
  description: string;
  mediaPath: string;
  posterPath?: string;
  socialUrl?: string;
  platformLabel?: string;
  aspectRatio: MediaAspectRatio;
  badge: string;
}

/** Social graphic or promotional card displayed alongside a client spotlight. */
export interface GraphicItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  mediaPath: string;
  aspectRatio: MediaAspectRatio;
}

/** Complete client spotlight shown on the Home preview and the Work page. */
export interface ClientSpotlight {
  slug: string;
  name: string;
  shortName: string;
  category: string;
  accentColor: string;
  role: string;
  summary: string;
  narrative: string;
  metrics: ClientMetric[];
  reels: ReelItem[];
  graphics: GraphicItem[];
  deliverables: string[];
  logoPath?: string;
  logoAlt?: string;
  logoSurface?: 'light' | 'dark';
  websiteUrl?: string;
  websiteLabel?: string;
}

/** Grouped list of marketing tools and skills shown as a dusty-blue card on the Skills page. */
export interface SkillCategory {
  id: string;
  title: string;
  skills: string[];
}

/** Concise service highlight shown on the email-first Contact page. */
export interface CollaborationArea {
  id: string;
  title: string;
  detail: string;
}

/** Freelance inquiry copy and collaboration overview displayed on the Contact page. */
export interface ContactContent {
  eyebrow: string;
  heading: string;
  subheading: string;
  email: string;
  mailtoHref: string;
  availabilityNote: string;
  responseNote: string;
  collaborationHeading: string;
  collaborationIntro: string;
  collaborationAreas: CollaborationArea[];
  serviceAreaLabel: string;
  serviceAreaValue: string;
}

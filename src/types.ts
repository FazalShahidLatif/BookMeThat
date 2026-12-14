export interface AffiliatePartner {
  id: string;
  name: string;
  category: 'connectivity' | 'transport' | 'booking' | 'utility';
  url: string;
  description: string;
  benefits: string[];
  searchKeywords: string[];
  features: string[];
}

export interface AtAGlance {
  topPick: string;
  bestFor: string;
  runnerUp?: string;
  note?: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  silo: 'connectivity' | 'transport' | 'booking' | 'utility';
  summary: string;
  content: string; // HTML-like structured format for semantic SEO (rich blocks)
  readabilityScore: number;
  longTailKeywords: string[];
  searchVolume: string;
  youtubeId?: string; // Capabilities of embedding youtube videos
  hero?: string; // Descriptive text prompt for the article hero image
  altTextMap: Record<string, string>; // Image optimization
  metaTitle?: string; // SEO optimization
  metaDescription?: string; // SEO optimization
  atAGlance?: AtAGlance;
  /** Optional primary action for the At a Glance card. When present it replaces the
   * generic "Find your match in 60s" quiz link so the top of the page offers the page's own recommendation. */
  primaryCta?: { label: string; href: string; note?: string };
    /** Optional 3-line answer shown directly under the H1. Only set on pages
     * where the comparison has a clear first answer, so the box stays page-specific. */
    shortAnswer?: {
      lead: string;
      options: Array<{ name: string; best: string; note: string }>;
    };
  }

export interface SiloCategory {
  id: 'connectivity' | 'transport' | 'booking' | 'utility';
  title: string;
  tagline: string;
  description: string;
  icon: string;
  highVolumeKeywords: string[];
}

export interface PlanningInput {
  destination: string;
  durationDays: number;
  budget: 'budget' | 'midrange' | 'premium';
  transportNeeded: boolean;
  needsSim: boolean;
  needsVpn: boolean;
  needsInsurance: boolean;
}

export interface YouTubeEmbed {
  title: string;
  videoId: string;
  description: string;
  category: string;
}

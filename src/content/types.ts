export type PublishedLocale = "en";
export type PlannedLocale = "fa";
export type LocaleCode = PublishedLocale | PlannedLocale;
export type TextDirection = "ltr" | "rtl";

export interface LocaleDefinition {
  readonly code: LocaleCode;
  readonly label: string;
  readonly direction: TextDirection;
  readonly pathPrefix: `/${string}`;
  readonly published: boolean;
}

export type LinkKind = "internal" | "external" | "email" | "download";

export interface ContentLink {
  readonly label: string;
  readonly href: string;
  readonly kind: LinkKind;
  readonly accessibleLabel?: string;
}

export interface NavigationItem {
  readonly label: string;
  readonly href: `#${string}` | `/${string}`;
}

export interface NavigationContent {
  readonly brandLabel: string;
  readonly skipLinkLabel: string;
  readonly menuLabel: string;
  readonly openMenuLabel: string;
  readonly closeMenuLabel: string;
  readonly items: readonly NavigationItem[];
  readonly primaryAction: ContentLink;
}

export interface Profile {
  readonly name: string;
  readonly initials: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly targetRoles: readonly string[];
  readonly tagline: string;
  readonly summary: string;
  readonly location: string;
  readonly experienceLabel: string;
  readonly disciplines: readonly string[];
  readonly heroActions: readonly ContentLink[];
}

export type MetricCategory =
  | "cloud-economics"
  | "delivery"
  | "platform-scale"
  | "efficiency"
  | "resilience";

export interface Metric {
  readonly id: string;
  readonly value: string;
  readonly label: string;
  readonly context: string;
  /** Keeps scope or third-party qualifiers visible where a number could be misread. */
  readonly qualifier?: string;
  readonly category: MetricCategory;
  readonly featured: boolean;
}

export interface Experience {
  readonly id: string;
  readonly organization: string;
  readonly role: string;
  readonly period: string;
  readonly engagement?: string;
  readonly locationMode?: string;
  readonly summary: string;
  readonly achievements: readonly string[];
  readonly technologies?: readonly string[];
  readonly featured: boolean;
}

export interface CapabilityGroup {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly capabilities: readonly string[];
}

export interface CaseStudyDecision {
  readonly title: string;
  readonly detail: string;
}

export interface CaseStudyNarrative {
  readonly challenge: string;
  readonly role: string;
  readonly decisions: readonly CaseStudyDecision[];
  readonly outcomes: readonly string[];
}

export interface CaseStudySeo {
  readonly title: string;
  readonly description: string;
  readonly canonicalPath: `/en/work/${string}`;
}

export interface CaseStudy {
  readonly slug: "behravan-quickhands" | "tsetab" | "hatef-ir";
  readonly organization: string;
  readonly kicker: string;
  readonly title: string;
  readonly summary: string;
  readonly formalRole: string;
  readonly period: string;
  readonly engagement?: string;
  readonly technologies: readonly string[];
  readonly metricIds: readonly string[];
  readonly narrative: CaseStudyNarrative;
  readonly links?: readonly ContentLink[];
  readonly seo: CaseStudySeo;
}

export type SceneChapterId =
  | "hero"
  | "impact"
  | "experience"
  | "work"
  | "capabilities"
  | "contact";

export type SceneFormation =
  | "constellation"
  | "stabilized-network"
  | "data-timeline"
  | "system-cores"
  | "capability-orbits"
  | "signal";

export interface SceneChapter {
  readonly id: SceneChapterId;
  readonly sectionId: string;
  readonly formation: SceneFormation;
  readonly narrative: string;
  readonly accent: "orange" | "blue" | "purple";
  readonly motionIntensity: "low" | "medium" | "high";
}

export interface SectionIntro {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
}

export interface HomeContent {
  readonly impact: SectionIntro;
  readonly experience: SectionIntro;
  readonly work: SectionIntro;
  readonly capabilities: SectionIntro;
  readonly journeyLabel: string;
  readonly caseStudyActionLabel: string;
  readonly motionToggleLabel: string;
  readonly motionToggleOnLabel: string;
  readonly motionToggleOffLabel: string;
  readonly skipIntroLabel: string;
  readonly loadingSceneLabel: string;
  readonly sceneUnavailableLabel: string;
}

export interface ContactContent {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly locationLabel: string;
  readonly actions: readonly ContentLink[];
  readonly copyright: string;
}

export interface SeoDocument {
  readonly title: string;
  readonly description: string;
  readonly canonicalPath: `/${string}`;
}

export interface PersonStructuredData {
  readonly type: "Person";
  readonly name: string;
  readonly jobTitle: string;
  readonly email: string;
  readonly addressLocality: string;
  readonly addressCountry: string;
  readonly sameAs: readonly string[];
  readonly knowsAbout: readonly string[];
}

export interface ProfilePageStructuredData {
  readonly type: "ProfilePage";
  readonly name: string;
  readonly description: string;
  readonly inLanguage: PublishedLocale;
}

export interface SoftwareSourceCodeStructuredData {
  readonly type: "SoftwareSourceCode";
  readonly name: string;
  readonly description: string;
  readonly programmingLanguage: string;
  readonly runtimePlatform: readonly string[];
}

export interface SeoContent {
  readonly siteName: string;
  readonly titleTemplate: string;
  readonly home: SeoDocument;
  readonly keywords: readonly string[];
  readonly openGraphLocale: string;
  readonly structuredData: {
    readonly person: PersonStructuredData;
    readonly profilePage: ProfilePageStructuredData;
    readonly hatefIr: SoftwareSourceCodeStructuredData;
  };
}

export interface PortfolioContent {
  readonly locale: PublishedLocale;
  readonly direction: TextDirection;
  readonly navigation: NavigationContent;
  readonly profile: Profile;
  readonly home: HomeContent;
  readonly metrics: readonly Metric[];
  readonly experience: readonly Experience[];
  readonly capabilities: readonly CapabilityGroup[];
  readonly caseStudies: readonly CaseStudy[];
  readonly sceneChapters: readonly SceneChapter[];
  readonly contact: ContactContent;
  readonly seo: SeoContent;
}

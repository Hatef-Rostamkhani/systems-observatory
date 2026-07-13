import type { PortfolioContent } from "../types";
import { capabilities } from "./capabilities";
import { caseStudies } from "./case-studies";
import { contact } from "./contact";
import { experience } from "./experience";
import { home } from "./home";
import { metrics } from "./metrics";
import { navigation } from "./navigation";
import { profile } from "./profile";
import { sceneChapters } from "./scene-chapters";
import { seo } from "./seo";

export {
  capabilities,
  caseStudies,
  contact,
  experience,
  home,
  metrics,
  navigation,
  profile,
  sceneChapters,
  seo,
};

export const enContent: PortfolioContent = {
  locale: "en",
  direction: "ltr",
  navigation,
  profile,
  home,
  metrics,
  experience,
  capabilities,
  caseStudies,
  sceneChapters,
  contact,
  seo,
};

import type { SeoContent } from "../types";

export const seo: SeoContent = {
  siteName: "Hatef Rostamkhani — Systems Observatory",
  titleTemplate: "%s | Hatef Rostamkhani",
  home: {
    title: "Hatef Rostamkhani | Hands-on Technology Leader",
    description:
      "Portfolio of Hatef Rostamkhani, a hands-on technology leader with 15+ years across product leadership, platform architecture, cloud operations, applied AI, fintech, and search.",
    canonicalPath: "/en",
  },
  keywords: [
    "Hatef Rostamkhani",
    "CTO",
    "Head of Engineering",
    "technical architect",
    "platform engineering",
    "AWS architecture",
    "applied AI",
    "fintech engineering",
    "cloud operations",
  ],
  openGraphLocale: "en_US",
  structuredData: {
    person: {
      type: "Person",
      name: "Hatef Rostamkhani",
      jobTitle: "Hands-on Technology Leader",
      email: "hatef.rostamkhani@gmail.com",
      addressLocality: "Tehran",
      addressCountry: "Iran",
      sameAs: [
        "https://github.com/Hatef-Rostamkhani",
        "https://jobvision.ir/cv/38569320-210951",
      ],
      knowsAbout: [
        "Product and people leadership",
        "Platform architecture",
        "AWS and Kubernetes",
        "Infrastructure as code",
        "Applied AI",
        "Operational resilience",
        "Cloud economics",
      ],
    },
    profilePage: {
      type: "ProfilePage",
      name: "Hatef Rostamkhani — Systems Observatory",
      description:
        "A portfolio covering product leadership, platform architecture, cloud operations, production AI delivery, and founder-led engineering.",
      inLanguage: "en",
    },
    hatefIr: {
      type: "SoftwareSourceCode",
      name: "Hatef.ir",
      description:
        "An open-source C++20 search platform with session-based APIs and SPA-aware crawling.",
      programmingLanguage: "C++20",
      runtimePlatform: ["Docker", "MongoDB", "Redis", "Kafka"],
    },
  },
};

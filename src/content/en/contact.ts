import type { ContactContent } from "../types";

export const contact: ContactContent = {
  eyebrow: "Open channel",
  title: "Let’s turn the next complex system into clear impact.",
  description:
    "For CTO, Head of Engineering, technical architecture, and platform leadership conversations, email is the best place to start.",
  locationLabel: "Based in Tehran, Iran",
  actions: [
    {
      label: "Email Hatef",
      href: "mailto:hatef.rostamkhani@gmail.com",
      kind: "email",
      accessibleLabel: "Email Hatef Rostamkhani",
    },
    {
      label: "Download résumé",
      href: "/Hatef_Rostamkhani_CTO_Technical_Architect.pdf",
      kind: "download",
      accessibleLabel: "Download Hatef Rostamkhani's résumé as a PDF",
    },
    {
      label: "GitHub",
      href: "https://github.com/Hatef-Rostamkhani",
      kind: "external",
      accessibleLabel: "Visit Hatef Rostamkhani on GitHub",
    },
  ],
  copyright: "Hatef Rostamkhani. All rights reserved.",
};

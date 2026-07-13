import type { NavigationContent } from "../types";

export const navigation: NavigationContent = {
  brandLabel: "Hatef Rostamkhani",
  skipLinkLabel: "Skip to main content",
  menuLabel: "Primary navigation",
  openMenuLabel: "Open navigation",
  closeMenuLabel: "Close navigation",
  items: [
    { label: "Impact", href: "#impact" },
    { label: "Experience", href: "#experience" },
    { label: "Selected work", href: "#work" },
    { label: "Leadership", href: "#capabilities" },
  ],
  primaryAction: {
    label: "Start a conversation",
    href: "mailto:hatef.rostamkhani@gmail.com",
    kind: "email",
    accessibleLabel: "Email Hatef Rostamkhani",
  },
};

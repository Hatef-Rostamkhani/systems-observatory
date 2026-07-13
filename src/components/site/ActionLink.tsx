import Link from "next/link";

import type { ContentLink } from "@/content";

interface ActionLinkProps {
  link: ContentLink;
  className?: string;
  showArrow?: boolean;
}

export function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18">
      <path d="M4 10h11M10.5 5.5 15 10l-4.5 4.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ActionLink({ link, className = "action", showArrow = true }: ActionLinkProps) {
  const label = (
    <>
      <span>{link.label}</span>
      {showArrow ? <ArrowIcon /> : null}
    </>
  );

  const common = {
    className,
    "aria-label": link.accessibleLabel,
  };

  if (link.kind === "internal" && link.href.startsWith("/")) {
    return (
      <Link {...common} href={link.href}>
        {label}
      </Link>
    );
  }

  return (
    <a
      {...common}
      href={link.href}
      download={link.kind === "download" ? true : undefined}
      target={link.kind === "external" ? "_blank" : undefined}
      rel={link.kind === "external" ? "noreferrer" : undefined}
    >
      {label}
    </a>
  );
}

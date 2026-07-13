import Link from "next/link";

import type { NavigationContent } from "@/content";

import { ActionLink } from "./ActionLink";

interface SiteHeaderProps {
  navigation: NavigationContent;
  onHome?: boolean;
}

export function SiteHeader({ navigation, onHome = false }: SiteHeaderProps) {
  return (
    <>
      <a className="skip-link" href="#main-content" tabIndex={0}>
        {navigation.skipLinkLabel}
      </a>
      <header className="site-header">
        <div className="site-header-inner">
          <Link className="brand" href="/en" aria-label={`${navigation.brandLabel}, home`}>
            <span className="brand-mark" aria-hidden="true">
              <span>H</span>
              <i />
            </span>
            <span className="brand-copy">
              <strong>Hatef Rostamkhani</strong>
              <small>Systems / Observatory</small>
            </span>
          </Link>

          <nav aria-label={navigation.menuLabel} className="primary-nav">
            {navigation.items.map((item) => (
              <a key={item.href} href={onHome ? item.href : `/en${item.href}`}>
                {item.label}
              </a>
            ))}
          </nav>

          <ActionLink
            link={navigation.primaryAction}
            className="header-action"
            showArrow={false}
          />
        </div>
      </header>
    </>
  );
}

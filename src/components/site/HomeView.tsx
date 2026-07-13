import Link from "next/link";

import { ObservatoryStage } from "@/components/observatory";
import type { Experience, PortfolioContent } from "@/content";

import { ActionLink, ArrowIcon } from "./ActionLink";
import { ChapterRail } from "./ChapterRail";
import { MotionOrchestrator } from "./MotionOrchestrator";
import { SiteHeader } from "./SiteHeader";

interface HomeViewProps {
  content: PortfolioContent;
}

const timelineIds = new Set([
  "vasl",
  "baham",
  "behravan-quickhands",
  "faramin",
  "tsetab",
  "hatef-ir",
  "persian-mail",
]);

function ExperienceItem({ item, index }: { item: Experience; index: number }) {
  return (
    <article className="timeline-item" data-reveal>
      <div className="timeline-index" aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </div>
      <div className="timeline-meta">
        <time>{item.period}</time>
        <span>{item.locationMode ?? item.engagement ?? "Independent"}</span>
      </div>
      <div className="timeline-copy">
        <p className="timeline-role">{item.role}</p>
        <h3>{item.organization}</h3>
        <p>{item.summary}</p>
        {item.technologies?.length ? (
          <ul className="tag-list" aria-label={`Technologies used at ${item.organization}`}>
            {item.technologies.slice(0, 5).map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}

function MetricValue({ value }: { value: string }) {
  const transition = value.split("→").map((part) => part.trim());

  if (transition.length !== 2 || transition.some((part) => !part)) {
    return <strong className="metric-value">{value}</strong>;
  }

  const [from, to] = transition;

  return (
    <strong className="metric-value metric-value-transition">
      <span className="sr-only">{from} to {to}</span>
      <span className="metric-transition-visual" aria-hidden="true">
        <span>{from}</span>
        <svg
          className="metric-transition-arrow"
          viewBox="0 0 28 16"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M1 8h24M19 2l6 6-6 6" />
        </svg>
        <span>{to}</span>
      </span>
    </strong>
  );
}

export function HomeView({ content }: HomeViewProps) {
  const featuredMetrics = content.metrics.filter((metric) => metric.featured);
  const timeline = content.experience.filter((item) => timelineIds.has(item.id));
  const earlierSystems = content.experience.filter((item) => !timelineIds.has(item.id));

  return (
    <div className="site-shell">
      <SiteHeader navigation={content.navigation} onHome />
      <ObservatoryStage quality="auto" showEffectsToggle />
      <MotionOrchestrator />
      <ChapterRail />

      <main id="main-content" tabIndex={-1}>
        <section className="hero section-shell" id="hero" data-scene="hero" aria-labelledby="hero-title">
          <div className="content-column hero-layout">
            <div className="hero-copy">
              <div className="hero-status" data-reveal>
                <span className="status-dot" aria-hidden="true" />
                <span>Available for CTO / Head of Engineering conversations</span>
              </div>
              <p className="eyebrow" data-reveal>
                {content.profile.eyebrow} <span>·</span> {content.profile.experienceLabel}
              </p>
              <h1 className="hero-title" id="hero-title" data-reveal>
                <span className="hero-name">{content.profile.name}</span>
                <span>{content.profile.title}</span>
              </h1>
              <p className="hero-lead" data-reveal>{content.profile.tagline}</p>
              <p className="hero-summary" data-reveal>{content.profile.summary}</p>
              <div className="action-group" data-reveal>
                {content.profile.heroActions.map((link, index) => (
                  <ActionLink
                    key={link.href}
                    link={link}
                    className={`action ${index === 0 ? "action-primary" : "action-secondary"}`}
                  />
                ))}
              </div>
            </div>

            <aside className="system-readout" aria-label="Professional focus" data-reveal>
              <div className="readout-header">
                <span>System profile</span>
                <span className="mono">HR-15+</span>
              </div>
              <div className="readout-core" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <dl>
                <div><dt>Mode</dt><dd>Hands-on leadership</dd></div>
                <div><dt>Domain</dt><dd>AI · Fintech · Cloud</dd></div>
                <div><dt>Focus</dt><dd>Scale · Resilience · Delivery</dd></div>
                <div><dt>Location</dt><dd>{content.profile.location}</dd></div>
              </dl>
              <div className="readout-footer"><span>Production accountable</span><i /></div>
            </aside>
          </div>

          <a className="scroll-cue" href="#impact" aria-label="Continue to measured impact">
            <span>Scroll to observe</span>
            <i aria-hidden="true" />
          </a>
        </section>

        <section className="section-shell impact-section" id="impact" data-scene="impact" aria-labelledby="impact-title">
          <div className="content-column">
            <div className="section-heading" data-reveal>
              <div>
                <p className="eyebrow">01 · {content.home.impact.eyebrow}</p>
                <h2 id="impact-title">{content.home.impact.title}</h2>
              </div>
              <p>{content.home.impact.description}</p>
            </div>

            <div className="metrics-grid">
              {featuredMetrics.map((metric, index) => (
                <article className={`metric-card metric-${index + 1}`} key={metric.id} data-reveal>
                  <div className="metric-topline"><span>{String(index + 1).padStart(2, "0")}</span><i /></div>
                  <MetricValue value={metric.value} />
                  <h3>{metric.label}</h3>
                  <p>{metric.context}</p>
                  {metric.qualifier ? <small>{metric.qualifier}</small> : null}
                </article>
              ))}
            </div>

            <div className="impact-note" data-reveal>
              <span className="mono">PROOF / CONTEXT</span>
              <p>Every number retains its project scope and qualifier. No blended metrics. No inflated titles.</p>
            </div>
          </div>
        </section>

        <section className="section-shell experience-section" id="experience" data-scene="experience" aria-labelledby="experience-title">
          <div className="content-column">
            <div className="section-heading" data-reveal>
              <div>
                <p className="eyebrow">02 · {content.home.experience.eyebrow}</p>
                <h2 id="experience-title">{content.home.experience.title}</h2>
              </div>
              <p>{content.home.experience.description}</p>
            </div>

            <div className="timeline" aria-label={content.home.journeyLabel}>
              {timeline.map((item, index) => (
                <ExperienceItem item={item} index={index} key={item.id} />
              ))}
            </div>

            <div className="earlier-systems" data-reveal>
              <p className="eyebrow">Earlier systems / continued depth</p>
              <div className="earlier-grid">
                {earlierSystems.map((item) => (
                  <article key={item.id}>
                    <time>{item.period}</time>
                    <h3>{item.organization}</h3>
                    <p>{item.summary}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section-shell work-section" id="work" data-scene="work" aria-labelledby="work-title">
          <div className="content-column">
            <div className="section-heading" data-reveal>
              <div>
                <p className="eyebrow">03 · {content.home.work.eyebrow}</p>
                <h2 id="work-title">{content.home.work.title}</h2>
              </div>
              <p>{content.home.work.description}</p>
            </div>

            <div className="case-grid">
              {content.caseStudies.map((caseStudy, index) => (
                <article className={`case-card case-accent-${index + 1}`} key={caseStudy.slug} data-reveal>
                  <div className="case-card-index">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <i aria-hidden="true" />
                    <span>CASE</span>
                  </div>
                  <p className="case-kicker">{caseStudy.kicker}</p>
                  <h3>{caseStudy.title}</h3>
                  <p>{caseStudy.summary}</p>
                  <ul className="tag-list" aria-label={`${caseStudy.organization} technologies`}>
                    {caseStudy.technologies.slice(0, 5).map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                  <Link className="case-link" href={`/en/work/${caseStudy.slug}`}>
                    <span>{content.home.caseStudyActionLabel}</span>
                    <ArrowIcon />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell capabilities-section" id="capabilities" data-scene="work" aria-labelledby="capabilities-title">
          <div className="content-column">
            <div className="section-heading" data-reveal>
              <div>
                <p className="eyebrow">04 · {content.home.capabilities.eyebrow}</p>
                <h2 id="capabilities-title">{content.home.capabilities.title}</h2>
              </div>
              <p>{content.home.capabilities.description}</p>
            </div>

            <div className="capabilities-grid">
              {content.capabilities.map((group, index) => (
                <article className="capability-card" key={group.id} data-reveal>
                  <div className="capability-icon" aria-hidden="true"><span>{index + 1}</span><i /></div>
                  <h3>{group.title}</h3>
                  <p>{group.summary}</p>
                  <ul>
                    {group.capabilities.map((capability) => <li key={capability}>{capability}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell contact-section" id="contact" data-scene="contact" aria-labelledby="contact-title">
          <div className="content-column">
            <div className="contact-panel" data-reveal>
              <div className="contact-orbit" aria-hidden="true"><span /><span /><i /></div>
              <p className="eyebrow">05 · {content.contact.eyebrow}</p>
              <h2 id="contact-title">{content.contact.title}</h2>
              <p>{content.contact.description}</p>
              <div className="action-group contact-actions">
                {content.contact.actions.map((link, index) => (
                  <ActionLink
                    key={link.href}
                    link={link}
                    className={`action ${index === 0 ? "action-primary" : "action-secondary"}`}
                  />
                ))}
              </div>
              <div className="contact-meta">
                <span>{content.contact.locationLabel}</span>
                <span>English · Persian-ready</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="content-column">
          <p>© {new Date().getFullYear()} {content.contact.copyright}</p>
          <a href="#main-content">Return to origin ↑</a>
        </div>
      </footer>
    </div>
  );
}

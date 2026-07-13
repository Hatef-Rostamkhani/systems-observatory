import Link from "next/link";

import { ObservatoryStage } from "@/components/observatory";
import type { CaseStudy, Metric, PortfolioContent } from "@/content";

import { ActionLink, ArrowIcon } from "./ActionLink";
import { MotionOrchestrator } from "./MotionOrchestrator";
import { SiteHeader } from "./SiteHeader";

interface CaseStudyViewProps {
  caseStudy: CaseStudy;
  content: PortfolioContent;
}

function CaseMetric({ metric }: { metric: Metric }) {
  return (
    <article className="case-metric" data-reveal>
      <strong>{metric.value}</strong>
      <h3>{metric.label}</h3>
      <p>{metric.context}</p>
      {metric.qualifier ? <small>{metric.qualifier}</small> : null}
    </article>
  );
}

export function CaseStudyView({ caseStudy, content }: CaseStudyViewProps) {
  const caseMetrics = caseStudy.metricIds
    .map((metricId) => content.metrics.find((metric) => metric.id === metricId))
    .filter((metric): metric is Metric => Boolean(metric));
  const currentIndex = content.caseStudies.findIndex((item) => item.slug === caseStudy.slug);
  const nextCase = content.caseStudies[(currentIndex + 1) % content.caseStudies.length];

  return (
    <div className="site-shell case-site-shell">
      <SiteHeader navigation={content.navigation} />
      <ObservatoryStage quality="auto" showEffectsToggle defaultScene="work" />
      <MotionOrchestrator />

      <main id="main-content" tabIndex={-1}>
        <section className="case-hero section-shell" data-scene="work" aria-labelledby="case-title">
          <div className="content-column case-hero-grid">
            <div className="case-hero-copy">
              <Link className="back-link" href="/en#work">← Back to selected work</Link>
              <p className="eyebrow" data-reveal>{caseStudy.kicker}</p>
              <h1 id="case-title" data-reveal>{caseStudy.title}</h1>
              <p className="case-hero-summary" data-reveal>{caseStudy.summary}</p>
            </div>
            <dl className="case-facts" data-reveal>
              <div><dt>Organization</dt><dd>{caseStudy.organization}</dd></div>
              <div><dt>Formal role</dt><dd>{caseStudy.formalRole}</dd></div>
              <div><dt>Period</dt><dd>{caseStudy.period}</dd></div>
              {caseStudy.engagement ? <div><dt>Engagement</dt><dd>{caseStudy.engagement}</dd></div> : null}
            </dl>
          </div>
        </section>

        {caseMetrics.length ? (
          <section className="case-metrics-section section-shell" data-scene="impact" aria-labelledby="case-impact-title">
            <div className="content-column">
              <p className="eyebrow" data-reveal>Verified outcomes</p>
              <h2 className="sr-only" id="case-impact-title">Measured outcomes for {caseStudy.organization}</h2>
              <div className="case-metrics-grid">
                {caseMetrics.map((metric) => <CaseMetric metric={metric} key={metric.id} />)}
              </div>
            </div>
          </section>
        ) : null}

        <section className="case-narrative section-shell" data-scene="experience" aria-labelledby="challenge-title">
          <div className="content-column narrative-grid">
            <div className="narrative-label" data-reveal><span>01</span><p>Context</p></div>
            <div className="narrative-copy" data-reveal>
              <p className="eyebrow">The challenge</p>
              <h2 id="challenge-title">Complexity in its real operating context.</h2>
              <p>{caseStudy.narrative.challenge}</p>
            </div>
            <div className="narrative-label" data-reveal><span>02</span><p>Accountability</p></div>
            <div className="narrative-copy" data-reveal>
              <p className="eyebrow">The role</p>
              <h2>Where ownership sat.</h2>
              <p>{caseStudy.narrative.role}</p>
            </div>
          </div>
        </section>

        <section className="decisions-section section-shell" data-scene="work" aria-labelledby="decisions-title">
          <div className="content-column">
            <div className="section-heading" data-reveal>
              <div><p className="eyebrow">03 · Architecture decisions</p><h2 id="decisions-title">Decisions over decoration.</h2></div>
              <p>Only decisions documented in the public résumé are included here.</p>
            </div>
            <div className="decision-list">
              {caseStudy.narrative.decisions.map((decision, index) => (
                <article key={decision.title} data-reveal>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{decision.title}</h3>
                  <p>{decision.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="outcomes-section section-shell" data-scene="contact" aria-labelledby="outcomes-title">
          <div className="content-column outcomes-grid">
            <div data-reveal>
              <p className="eyebrow">04 · Outcomes</p>
              <h2 id="outcomes-title">What changed in production.</h2>
            </div>
            <ol data-reveal>
              {caseStudy.narrative.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
            </ol>
          </div>
        </section>

        <section className="case-stack-section" aria-labelledby="stack-title">
          <div className="content-column" data-reveal>
            <p className="eyebrow" id="stack-title">System components</p>
            <ul className="stack-marquee">
              {caseStudy.technologies.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
            {caseStudy.links?.length ? (
              <div className="action-group">
                {caseStudy.links.map((link) => <ActionLink key={link.href} link={link} className="action action-secondary" />)}
              </div>
            ) : null}
          </div>
        </section>

        <section className="next-case section-shell" aria-labelledby="next-case-title">
          <div className="content-column" data-reveal>
            <p className="eyebrow">Continue through the system</p>
            <Link href={`/en/work/${nextCase.slug}`}>
              <span>
                <small>Next case study</small>
                <strong id="next-case-title">{nextCase.organization}</strong>
              </span>
              <ArrowIcon />
            </Link>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="content-column"><p>© {new Date().getFullYear()} {content.contact.copyright}</p><Link href="/en">Systems Observatory</Link></div>
      </footer>
    </div>
  );
}

import type { ReactNode } from "react";
import mediaCity from "../assets/media-city.webp";
import mediaCityLarge from "../assets/media-city-1440.webp";
import type { PageContent } from "../content";
import { urls } from "../content/shared";
import { AccentStop } from "./AccentStop";

type WorkSectionProps = {
  content: PageContent["work"];
};

export function WorkSection({ content }: WorkSectionProps) {
  const { bitesize, vehicleSearch } = content;

  return (
    <section id="work" aria-labelledby="work-heading" className="section-block">
      <h2 id="work-heading" className="section-heading">
        {content.heading}
        <AccentStop />
      </h2>
      <div className="case-grid">
        <CaseFile
          art={
            <figure className="media-photo">
              <img
                src={mediaCity}
                srcSet={`${mediaCity} 960w, ${mediaCityLarge} 1440w`}
                sizes="(max-width: 43rem) 100vw, 50vw"
                width={960}
                height={686}
                alt={bitesize.photoAlt}
                loading="lazy"
              />
              <figcaption>
                <span className="caption-rule" aria-hidden="true"></span>
                MediaCity, Salford
              </figcaption>
            </figure>
          }
          eyebrow={bitesize.eyebrow}
          title={bitesize.title}
          summary={bitesize.summary}
          contributionLabel={content.contributionLabel}
          contribution={bitesize.contribution}
          link={{ href: urls.bitesizeApp, label: bitesize.appLink }}
        />
        <CaseFile
          art={
            <figure className="metric-art">
              <figcaption className="metric-label">
                {vehicleSearch.metricSubject} <span>/</span> {vehicleSearch.metricMeasure}
              </figcaption>
              <div className="metric-content">
                <p className="metric-number">
                  &lt;1<span> s</span>
                </p>
                <dl className="metric-plot">
                  <div>
                    <dt>{vehicleSearch.before}</dt>
                    <dd>8–10 s</dd>
                  </div>
                  <div>
                    <dt>{vehicleSearch.after}</dt>
                    <dd>&lt;1 s</dd>
                  </div>
                </dl>
              </div>
            </figure>
          }
          eyebrow={vehicleSearch.eyebrow}
          title={vehicleSearch.title}
          summary={vehicleSearch.summary}
          contributionLabel={content.contributionLabel}
          contribution={vehicleSearch.contribution}
        />
      </div>
      <div className="work-notes">
        {content.notes.map((note) => (
          <article key={note.title} className="work-note">
            <p className="eyebrow">{note.eyebrow}</p>
            <h3>{note.title}</h3>
            <p className="note-summary">{note.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

type CaseFileProps = {
  art: ReactNode;
  eyebrow: string;
  title: string;
  summary: string;
  contributionLabel: string;
  contribution: string;
  link?: { href: string; label: string };
};

function CaseFile({ art, eyebrow, title, summary, contributionLabel, contribution, link }: CaseFileProps) {
  return (
    <article className="case-file">
      {art}
      <div className="case-text">
        <p className="eyebrow">{eyebrow}</p>
        <h3>{title}</h3>
        <p className="case-summary">{summary}</p>
        <div className="contribution">
          <p className="eyebrow contribution-label">
            <span className="rule" aria-hidden="true"></span>
            {contributionLabel}
          </p>
          <p className="contribution-text">{contribution}</p>
          {link && (
            <a href={link.href} className="text-link">
              {link.label}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

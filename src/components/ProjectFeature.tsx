import type { PageContent } from "../content";
import { urls } from "../content/shared";
import { AccentStop } from "./AccentStop";

type ProjectFeatureProps = {
  content: PageContent["project"];
};

export function ProjectFeature({ content }: ProjectFeatureProps) {
  return (
    <section className="project-feature" id="project" aria-labelledby="project-title">
      <div className="project-copy">
        <p className="eyebrow">{content.eyebrow}</p>
        <h2 id="project-title">
          {content.title}
          <AccentStop />
        </h2>
        <p className="project-summary">{content.summary}</p>
        <p>{content.stack}</p>
        <div className="actions">
          <a className="button" href={urls.project}>
            {content.visit}
          </a>
          <a href={urls.projectSource} className="text-link">
            {content.source}
          </a>
        </div>
      </div>
      <div className="file-art" aria-hidden="true">
        <div className="file-stack">
          {content.stages.map((stage) => (
            <div key={stage} className="folder">
              <span>{stage}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

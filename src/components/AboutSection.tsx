import type { PageContent } from "../content";
import { AccentStop } from "./AccentStop";

type AboutSectionProps = {
  content: PageContent["about"];
};

export function AboutSection({ content }: AboutSectionProps) {
  return (
    <section id="about" aria-labelledby="about-heading" className="section-block">
      <h2 id="about-heading" className="section-heading">
        {content.heading}
        <AccentStop />
      </h2>
      <div className="about-grid">
        <p className="about-story">{content.story}</p>
        <div className="education">
          <p className="eyebrow">{content.education.eyebrow}</p>
          <h3>{content.education.school}</h3>
          <p>{content.education.text}</p>
        </div>
      </div>
    </section>
  );
}

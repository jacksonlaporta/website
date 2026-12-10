import type { PageContent } from "../content";
import { person } from "../content/shared";
import { AccentStop } from "./AccentStop";

type HeroProps = {
  content: PageContent["hero"];
};

export function Hero({ content }: HeroProps) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="role eyebrow">
          <span className="rule" aria-hidden="true"></span>
          {content.role}
        </p>
        <h1 id="hero-title" aria-label={person.fullName}>
          Jackson{" "}
          <em>
            Dalla Porta Alves
            <AccentStop />
          </em>
        </h1>
        <p className="intro">{content.intro}</p>
        <ul className="highlights">
          {content.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="actions">
          <a className="button" href="#work">
            {content.exploreWork}
          </a>
          <a href="#links" className="text-link">
            {content.getInTouch}
          </a>
        </div>
      </div>
      <figure className="portrait">
        <div className="portrait-mat">
          <img src={person.portrait} width={400} height={400} alt={person.fullName} />
        </div>
        <figcaption>
          <span className="pin" aria-hidden="true"></span>
          {content.location}
        </figcaption>
      </figure>
    </section>
  );
}

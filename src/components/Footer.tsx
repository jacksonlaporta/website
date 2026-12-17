import type { PageContent } from "../content";
import { analytics, person, urls } from "../content/shared";
import { AccentStop } from "./AccentStop";

type FooterProps = {
  content: PageContent["footer"];
};

const year = new Date().getFullYear();

export function Footer({ content }: FooterProps) {
  return (
    <footer className="footer" id="links" aria-labelledby="contact-heading">
      <div className="frame">
        <div className="contact-band">
          <div>
            <h2 id="contact-heading">
              {content.heading}
              <AccentStop />
            </h2>
            <p>{content.text}</p>
          </div>
          <div className="actions contact-actions">
            <a className="button" href={urls.linkedin}>
              {content.linkedin}
            </a>
            <a href={urls.github} className="text-link">
              {content.github}
            </a>
          </div>
        </div>
        <div className="colophon">
          <p>
            © {year} {person.fullName}
          </p>
          <div>
            <a href={urls.photoSource}>{content.photoCredit}</a>
            <a href={urls.photoLicense} hrefLang="en">
              CC BY-SA 2.0
            </a>
            {analytics.measurementId && (
              <button type="button" data-consent-open hidden>
                {content.cookieSettings}
              </button>
            )}
          </div>
          <a href="#top">{content.backToTop}</a>
        </div>
      </div>
    </footer>
  );
}

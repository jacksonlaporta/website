import type { PageContent } from "../content";
import { analytics } from "../content/shared";

type ConsentBannerProps = {
  content: PageContent["consent"];
};

export function ConsentBanner({ content }: ConsentBannerProps) {
  if (!analytics.measurementId) return null;

  return (
    <section
      id="consent"
      className="consent"
      aria-labelledby="consent-heading"
      data-measurement-id={analytics.measurementId}
      hidden
    >
      <h2 id="consent-heading" className="eyebrow">
        {content.heading}
      </h2>
      <p>
        {content.text}{" "}
        <a href={content.policyHref} target="_blank" rel="noopener noreferrer">
          {content.policyLink}
          <span className="visually-hidden"> {content.newTab}</span>
        </a>
      </p>
      <div className="actions">
        <button type="button" className="button" data-consent="granted">
          {content.accept}
        </button>
        <button type="button" className="button" data-consent="denied">
          {content.reject}
        </button>
      </div>
    </section>
  );
}

import type { Locale, PageContent } from "../content";
import { person } from "../content/shared";

type HeaderProps = {
  content: PageContent["header"];
  locale: Locale;
};

export function Header({ content, locale }: HeaderProps) {
  return (
    <header id="top" className="masthead">
      <a href="#main" className="skip-link">
        {content.skipLink}
      </a>
      <div className="frame masthead-inner">
        <a className="signature" href="#top" aria-label={person.fullName}>
          <span className="monogram" aria-hidden="true">
            ja<span>.</span>
          </span>
          <span>{person.shortName}</span>
        </a>
        <nav className="main-nav" aria-label={content.navLabel}>
          <a href="#work">{content.nav.work}</a>
          <a href="#project">{content.nav.project}</a>
          <a href="#about">{content.nav.about}</a>
          <a href="#links">{content.nav.contact}</a>
        </nav>
        <nav className="languages" aria-label={content.languageLabel}>
          <a
            href={content.languageHrefs.en}
            lang="en-GB"
            hrefLang="en-GB"
            aria-label="English"
            aria-current={locale === "en" ? "page" : undefined}
          >
            EN
          </a>
          <span aria-hidden="true">/</span>
          <a
            href={content.languageHrefs.pt}
            lang="pt-BR"
            hrefLang="pt-BR"
            aria-label="Português do Brasil"
            aria-current={locale === "pt" ? "page" : undefined}
          >
            PT
          </a>
        </nav>
      </div>
    </header>
  );
}

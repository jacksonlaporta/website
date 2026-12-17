import type { PageContent } from "./content";
import { AboutSection } from "./components/AboutSection";
import { ConsentBanner } from "./components/ConsentBanner";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ProjectFeature } from "./components/ProjectFeature";
import { WorkSection } from "./components/WorkSection";

type AppProps = {
  content: PageContent;
};

export function App({ content }: AppProps) {
  return (
    <>
      <Header content={content.header} locale={content.locale} />
      <main id="main" tabIndex={-1} className="frame">
        <Hero content={content.hero} />
        <WorkSection content={content.work} />
        <ProjectFeature content={content.project} />
        <AboutSection content={content.about} />
      </main>
      <Footer content={content.footer} />
      <ConsentBanner content={content.consent} />
    </>
  );
}

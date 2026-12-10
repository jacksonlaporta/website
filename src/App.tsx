import { profile } from "./content/profile";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { LinkList } from "./components/LinkList";
import { ProjectSummary } from "./components/ProjectSummary";
import { Section } from "./components/Section";
import { WorkList } from "./components/WorkList";

export default function App() {
  return (
    <div className="px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-prose text-base leading-relaxed sm:text-lg">
        <Header name={profile.name} headline={profile.headline} portraitAlt={profile.portraitAlt} />
        <main>
          <Section id="about" title={profile.headings.about}>
            <p>{profile.about}</p>
          </Section>
          <Section id="work" title={profile.headings.work}>
            <WorkList items={profile.work} />
          </Section>
          <Section id="project" title={profile.headings.project}>
            <ProjectSummary project={profile.project} />
          </Section>
          <Section id="links" title={profile.headings.links}>
            <p>{profile.contact}</p>
            <LinkList links={profile.links} />
          </Section>
        </main>
        <Footer name={profile.name} />
      </div>
    </div>
  );
}

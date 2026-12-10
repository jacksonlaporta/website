export type Locale = "en" | "pt";

export type WorkNote = {
  eyebrow: string;
  title: string;
  summary: string;
};

export type PageContent = {
  locale: Locale;
  header: {
    skipLink: string;
    navLabel: string;
    nav: { work: string; project: string; about: string; contact: string };
    languageLabel: string;
    /** Links to each language's page, relative to this page. */
    languageHrefs: Record<Locale, string>;
  };
  hero: {
    role: string;
    intro: string;
    /** Years of experience and core technologies, shown as one line under the intro. */
    highlights: string[];
    exploreWork: string;
    getInTouch: string;
    location: string;
  };
  work: {
    heading: string;
    contributionLabel: string;
    bitesize: {
      eyebrow: string;
      title: string;
      summary: string;
      contribution: string;
      appLink: string;
      photoAlt: string;
    };
    vehicleSearch: {
      eyebrow: string;
      title: string;
      summary: string;
      contribution: string;
      metricSubject: string;
      metricMeasure: string;
      before: string;
      after: string;
    };
    notes: WorkNote[];
  };
  project: {
    eyebrow: string;
    title: string;
    summary: string;
    stack: string;
    visit: string;
    source: string;
    /** The four folder labels in the illustration, from first to last stage. */
    stages: [string, string, string, string];
  };
  about: {
    heading: string;
    story: string;
    education: { eyebrow: string; school: string; text: string };
  };
  footer: {
    heading: string;
    text: string;
    linkedin: string;
    github: string;
    photoCredit: string;
    backToTop: string;
  };
};

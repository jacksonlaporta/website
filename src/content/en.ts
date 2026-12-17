import type { PageContent } from "./types";

export const en: PageContent = {
  locale: "en",
  header: {
    skipLink: "Skip to content",
    navLabel: "Main navigation",
    nav: { work: "Work", project: "Personal project", about: "About", contact: "Contact" },
    languageLabel: "Language",
    languageHrefs: { en: "./", pt: "./pt/" },
  },
  hero: {
    role: "Full stack software engineer",
    intro:
      "I build mobile apps and the services behind them. At the BBC, I helped take the new Bitesize app from its first commit to its launch on iOS and Android.",
    highlights: ["13 years of experience", "TypeScript", "React", "Node.js", "AWS"],
    exploreWork: "Explore my work",
    getInTouch: "Get in touch",
    location: "Salford, United Kingdom",
  },
  work: {
    heading: "Selected work",
    contributionLabel: "My contribution",
    bitesize: {
      eyebrow: "BBC · 2024–2026",
      title: "Rebuilding BBC Bitesize",
      summary:
        "I worked on the new iOS and Android apps and their Node.js services, from the first build through the public release in August 2026.",
      contribution:
        "I owned personalisation across the stack, from TypeScript and Express services on AWS Lambda through to the native screens students use.",
      appLink: "Get the app",
      photoAlt: "The illuminated BBC buildings reflected in the water at Salford Quays",
    },
    vehicleSearch: {
      eyebrow: "Modix UK · Cox Automotive",
      title: "A faster vehicle search",
      summary:
        "Car buyers used to wait around 8–10 seconds for results. At Modix, I helped bring that wait down to under a second.",
      contribution:
        "I proposed and implemented an incremental move from PHP and Smarty to React, replacing pages in stages while the existing product continued to run.",
      metricSubject: "Vehicle search",
      metricMeasure: "Load time",
      before: "Before",
      after: "After",
    },
    notes: [
      {
        eyebrow: "BBC · 2024–2025",
        title: "A tutor grounded in study guides",
        summary:
          "For a pilot tested with students, I built an AWS backend that retrieves relevant Bitesize material before generating a response. I moved the service from Node.js to Python.",
      },
      {
        eyebrow: "BBC · 2023–2024",
        title: "One home for engineering communities",
        summary:
          "I took a hackathon idea into production, bringing scattered resources into one internal portal. I built it with React, TypeScript and GraphQL, then simplified hosting with a static build.",
      },
    ],
  },
  project: {
    eyebrow: "Personal project",
    title: "Job application tracker",
    summary:
      "A place to keep track of each application, from saving a role to closing it. Sign in to keep your applications private and update them as you go.",
    stack:
      "I built it with Next.js, TypeScript, PostgreSQL and Prisma. AWS CDK defines the infrastructure, and the app runs on ECS Fargate.",
    visit: "Visit the project",
    source: "View source on GitHub",
    stages: ["Saved", "Applied", "Interview", "Closed"],
  },
  about: {
    heading: "About me",
    story:
      "My career has taken me from southern Brazil to Salford in the UK. Over 13 years in software, I’ve worked across web, native mobile and backend systems, including more than four years at the BBC.",
    education: {
      eyebrow: "Education · 2023–2024",
      school: "University of Bolton",
      text: "After studying Systems Analysis and Development in Brazil, I completed my degree in the UK with First Class Honours. My presentation on an interactive AI tutor received a Certificate of Achievement at the 2024 project showcase.",
    },
  },
  footer: {
    heading: "Get in touch",
    text: "Want to talk about a project or ask about my work? You can reach me on LinkedIn.",
    linkedin: "Message me on LinkedIn",
    github: "GitHub profile",
    photoCredit: "Photo credits · RussellHarryLee",
    backToTop: "Back to top",
    cookieSettings: "Cookie settings",
  },
  consent: {
    heading: "Cookies",
    text: "I’d like to use Google Analytics to count visits and see how people find this page. It sets cookies and shares visit data with Google. You can change your choice at any time from the footer.",
    policyLink: "How Google uses this data",
    policyHref: "https://policies.google.com/technologies/partner-sites?hl=en-GB",
    newTab: "(opens in a new tab)",
    accept: "Accept",
    reject: "Reject",
  },
};

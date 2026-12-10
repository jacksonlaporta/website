export type ProfileLink = {
  label: string;
  href: string;
  note: string;
};

export type WorkItem = {
  title: string;
  summary: string;
};

export type Project = {
  name: string;
  summary: string;
  link: ProfileLink;
};

export type Profile = {
  name: string;
  headline: string;
  portraitAlt: string;
  headings: {
    about: string;
    work: string;
    project: string;
    links: string;
  };
  about: string;
  work: WorkItem[];
  project: Project;
  contact: string;
  links: ProfileLink[];
};

export const profile: Profile = {
  name: "Jackson Dalla Porta Alves",
  headline: "Full Stack Software Engineer: TypeScript, React, Node.js and AWS",
  portraitAlt: "Portrait of Jackson Dalla Porta Alves",
  headings: {
    about: "About",
    work: "Selected work",
    project: "Project",
    links: "Links",
  },
  about:
    "I am a full stack software engineer with over 12 years of experience, strongest in TypeScript, Node.js and React. I spent over four years at the BBC working on web and mobile apps used by millions, most recently the rebuild of the BBC Bitesize app for iOS and Android and the Node.js services behind it.",
  work: [
    {
      title: "BBC Bitesize, 2024 to 2026",
      summary:
        "Core contributor to the ground-up rebuild of the app across iOS, Android and the Node.js backend services, from first commit to public launch in August 2026.",
    },
    {
      title: "Personalisation on BBC Bitesize",
      summary:
        "Owned the feature end to end, from the backend modules in TypeScript, Node.js and Express on AWS Lambda to the native screens.",
    },
    {
      title: "Generative AI tutor pilot at the BBC",
      summary:
        "Built the backend and AWS infrastructure for a tutor that grounds its answers in published study guides through retrieval-augmented generation, tested with students.",
    },
    {
      title: "Modix UK, part of Cox Automotive",
      summary:
        "Proposed and implemented an incremental migration from PHP/Smarty pages to React, and helped bring vehicle search load times from roughly 8–10 seconds to under one second.",
    },
  ],
  project: {
    name: "Job application tracker",
    summary:
      "A full-stack application built with Next.js, React, TypeScript, PostgreSQL and Prisma, deployed on Amazon ECS with AWS Fargate, with the infrastructure defined in AWS CDK.",
    link: {
      label: "jobs.jacksondallaporta.com",
      href: "https://jobs.jacksondallaporta.com",
      note: "(sign-in required)",
    },
  },
  contact: "Contact me through LinkedIn.",
  links: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/jacksondallaporta/",
      note: "www.linkedin.com/in/jacksondallaporta",
    },
    {
      label: "GitHub",
      href: "https://github.com/jacksonlaporta",
      note: "github.com/jacksonlaporta",
    },
  ],
};

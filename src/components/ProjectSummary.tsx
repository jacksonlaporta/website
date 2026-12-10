import type { Project } from "../content/profile";
import { TextLink } from "./TextLink";

type ProjectSummaryProps = {
  project: Project;
};

export function ProjectSummary({ project }: ProjectSummaryProps) {
  return (
    <>
      <h3 className="font-semibold text-stone-950 dark:text-stone-50">{project.name}</h3>
      <p className="mt-1">{project.summary}</p>
      <p className="mt-3">
        <TextLink href={project.link.href}>{project.link.label}</TextLink>{" "}
        <span className="whitespace-nowrap text-stone-600 dark:text-stone-400">{project.link.note}</span>
      </p>
    </>
  );
}

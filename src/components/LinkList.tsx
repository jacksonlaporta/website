import type { ProfileLink } from "../content/profile";
import { TextLink } from "./TextLink";

type LinkListProps = {
  links: ProfileLink[];
};

export function LinkList({ links }: LinkListProps) {
  return (
    <ul className="mt-4 space-y-2">
      {links.map((link) => (
        <li key={link.href} className="flex flex-wrap gap-x-3">
          <TextLink href={link.href}>{link.label}</TextLink>
          <span className="wrap-anywhere text-stone-600 dark:text-stone-400">{link.note}</span>
        </li>
      ))}
    </ul>
  );
}

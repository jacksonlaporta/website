import type { ReactNode } from "react";

type TextLinkProps = {
  href: string;
  children: ReactNode;
};

export function TextLink({ href, children }: TextLinkProps) {
  return (
    <a
      href={href}
      className="rounded-xs text-teal-800 underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 dark:text-teal-300 dark:focus-visible:outline-teal-300"
    >
      {children}
    </a>
  );
}

import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
};

export function Section({ id, title, children }: SectionProps) {
  return (
    <section aria-labelledby={id} className="border-t border-stone-200 py-10 dark:border-stone-800">
      <h2
        id={id}
        className="mb-5 text-sm font-semibold tracking-widest text-stone-600 uppercase dark:text-stone-400"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

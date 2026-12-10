import type { WorkItem } from "../content/profile";

type WorkListProps = {
  items: WorkItem[];
};

export function WorkList({ items }: WorkListProps) {
  return (
    <ul className="space-y-6">
      {items.map((item) => (
        <li key={item.title}>
          <h3 className="font-semibold text-stone-950 dark:text-stone-50">{item.title}</h3>
          <p className="mt-1">{item.summary}</p>
        </li>
      ))}
    </ul>
  );
}

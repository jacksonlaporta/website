type HeaderProps = {
  name: string;
  headline: string;
};

export function Header({ name, headline }: HeaderProps) {
  return (
    <header className="pb-12">
      <h1 className="text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl dark:text-stone-50">
        {name}
      </h1>
      <p className="mt-4 text-lg text-stone-600 dark:text-stone-400">{headline}</p>
    </header>
  );
}

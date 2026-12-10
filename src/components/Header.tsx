import portrait from "../assets/profile.jpg";

type HeaderProps = {
  name: string;
  headline: string;
  portraitAlt: string;
};

export function Header({ name, headline, portraitAlt }: HeaderProps) {
  return (
    <header className="pb-12">
      <img
        src={portrait}
        alt={portraitAlt}
        width={112}
        height={112}
        className="mb-8 size-28 rounded-full object-cover ring-1 ring-stone-200 dark:ring-stone-800"
      />
      <h1 className="text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl dark:text-stone-50">
        {name}
      </h1>
      <p className="mt-4 text-lg text-stone-600 dark:text-stone-400">{headline}</p>
    </header>
  );
}

type FooterProps = {
  name: string;
};

const year = new Date().getFullYear();

export function Footer({ name }: FooterProps) {
  return (
    <footer className="border-t border-stone-200 pt-8 text-sm text-stone-600 dark:border-stone-800 dark:text-stone-400">
      <p>
        © {year} {name}
      </p>
    </footer>
  );
}

import { portfolioData } from "../data/portfolio-data";

export default function TopBar() {
  const { brand, nav, ui } = portfolioData;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="mx-auto flex h-14 w-full max-w-3xl items-center gap-6 px-5 sm:px-8">
        <a
          href={brand.href}
          className="hidden shrink-0 text-body text-ink underline-offset-4 hover:underline hover:decoration-accent hover:decoration-2 md:inline-block"
        >
          {brand.label}
        </a>

        <nav
          aria-label={ui.navLabel}
          className="no-scrollbar -mx-2 -my-2 w-[calc(100%+1rem)] overflow-x-auto px-2 py-2 md:ms-auto md:w-auto"
        >
          <ul className="flex items-center justify-between gap-4 whitespace-nowrap sm:justify-end sm:gap-7">
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="inline-block py-2 text-small text-muted transition-colors hover:text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

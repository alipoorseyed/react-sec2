import { portfolioData } from "../data/portfolio-data";

export default function Contact() {
  const { contact } = portfolioData;

  return (
    <section
      id={contact.id}
      aria-labelledby={`${contact.id}-title`}
      className="border-t border-line py-14 sm:py-20"
    >
      <h2 id={`${contact.id}-title`} className="text-heading text-ink">
        {contact.title}
      </h2>

      <p className="mt-5 max-w-[36em] text-body text-muted">{contact.intro}</p>

      <ul className="mt-9 grid gap-x-12 sm:grid-cols-2">
        {contact.links.map((link) => (
          <li key={link.label} className="border-b border-line">
            <a
              href={link.href}
              className="group flex flex-col gap-0.5 py-4 text-start"
            >
              <span className="text-small text-muted">{link.label}</span>
              <span className="break-words text-body text-ink underline decoration-accent decoration-1 underline-offset-4 transition-colors group-hover:decoration-2 group-hover:decoration-ink">
                {link.value}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

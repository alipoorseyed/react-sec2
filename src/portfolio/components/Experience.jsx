import { portfolioData } from "../data/portfolio-data";

export default function Experience() {
  const { experience } = portfolioData;

  return (
    <section
      id={experience.id}
      aria-labelledby={`${experience.id}-title`}
      className="border-t border-line py-14 sm:py-20"
    >
      <h2 id={`${experience.id}-title`} className="text-heading text-ink">
        {experience.title}
      </h2>

      <ol className="mt-10">
        {experience.items.map((item, index) => {
          const isLast = index === experience.items.length - 1;

          return (
            <li
              key={`${item.org}-${item.role}`}
              className={`relative ps-8 ${isLast ? "" : "pb-10"}`}
            >
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="absolute start-[5px] top-3 -bottom-1.5 w-0.5 bg-line"
                />
              )}
              <span
                aria-hidden="true"
                className="absolute start-0 top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-paper"
              />

              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-lead text-ink">{item.org}</h3>
                <p className="text-small text-muted">{item.period}</p>
              </div>

              <p className="mt-1 text-body text-ink">{item.role}</p>

              <p className="mt-3 max-w-[38em] text-body text-muted">
                {item.description}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

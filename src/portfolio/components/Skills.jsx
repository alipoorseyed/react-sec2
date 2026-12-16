import { portfolioData } from "../data/portfolio-data";

export default function Skills() {
  const { skills } = portfolioData;

  return (
    <section
      id={skills.id}
      aria-labelledby={`${skills.id}-title`}
      className="border-t border-line py-14 sm:py-20"
    >
      <h2 id={`${skills.id}-title`} className="text-heading text-ink">
        {skills.title}
      </h2>

      <p className="mt-5 max-w-[36em] text-body text-muted">{skills.intro}</p>

      <div className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2">
        {skills.groups.map((group) => (
          <div key={group.title}>
            <h3 className="text-body text-ink">{group.title}</h3>
            <ul className="mt-3 flex flex-wrap gap-2.5">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-portfolio bg-accent-soft px-3.5 py-1.5 text-small text-ink"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
